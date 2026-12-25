#!/usr/bin/env python3
"""Create separate, draft-only X share posts from reviewed pilot copy.

python3 scripts/postiz-x-share-drafts.py              # validate/preview; no network
python3 scripts/postiz-x-share-drafts.py --self-test
agent-secrets run postiz-api-key -- python3 scripts/postiz-x-share-drafts.py --apply
"""
import argparse
import datetime as dt
import fcntl
import hashlib
import json
import os
import re
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PILOTS = ROOT / 'docs/social/pilots'
STATE = Path.home() / '.local/state/mauriciosuarez-dev/postiz-x-share-drafts'
API = 'http://127.0.0.1:5000/api/public/v1'
CHANNEL = 'cmuxo32ms0003lq80yehzmvh2'
QUERY = '/posts?' + urllib.parse.urlencode({'startDate':'2026-01-01T00:00:00.000Z','endDate':'2027-01-01T00:00:00.000Z'})


def plans():
    result = []
    for path in sorted(PILOTS.glob('**/x-share-post-es.md')):
        raw = path.read_text()
        if not raw.startswith('---\n') or '\n---\n' not in raw[4:]:
            raise ValueError(f'Invalid pilot frontmatter: {path}')
        front, body = raw[4:].split('\n---\n', 1)
        for expected in ('status: review-only', 'draft: true', 'publish: false', 'lang: es', 'format: x-share-post'):
            if expected not in front.splitlines():
                raise ValueError(f'Missing {expected}: {path}')
        match = re.search(r'^articleURL: "(https://mauriciosuarez\.dev/es/(?:articulos|writing)/[a-z0-9-]+/)"$', front, re.M)
        if not match:
            raise ValueError(f'Invalid articleURL: {path}')
        url = match.group(1)
        text = body.strip()
        if text.count(url) != 1 or len(text) > 280:
            raise ValueError(f'X share copy must cite its canonical article once and fit 280 chars: {path} ({len(text)})')
        if any(ord(c) < 32 and c not in '\n\t' for c in text):
            raise ValueError(f'Control character in copy: {path}')
        result.append({'key': str(path.relative_to(PILOTS)), 'path': path, 'url': url, 'text': text,
                       'sha256': hashlib.sha256(text.encode()).hexdigest()})
    if not result:
        raise ValueError('No reviewed X share pilots found')
    if len({p['url'] for p in result}) != len(result):
        raise ValueError('Duplicate article URL in X share pilots')
    return result


def request(method, path, body=None):
    key = os.environ.get('POSTIZ_API_KEY_TOKEN')
    if not key:
        raise ValueError('Use agent-secrets profile postiz-api-key; never read a .env file')
    req = urllib.request.Request(API + path, data=json.dumps(body).encode() if body is not None else None,
        method=method, headers={'Authorization': key, 'Content-Type':'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=40) as response:
            return json.load(response)
    except urllib.error.HTTPError as exc:
        raise RuntimeError(f'Postiz HTTP {exc.code}; reconcile the journal before retrying') from None
    except (urllib.error.URLError, TimeoutError):
        raise RuntimeError('Postiz request uncertain; reconcile live state before retrying') from None


def fingerprint(posts):
    return {p['id']: {**{k:p.get(k) for k in ('state','publishDate','releaseId','releaseURL','group')},
                       'contentSHA256':hashlib.sha256(p.get('content','').encode()).hexdigest(),
                       'settingsSHA256':hashlib.sha256((p.get('settings') or '').encode()).hexdigest()}
            for p in posts if (p.get('integration') or {}).get('id') == CHANNEL or p.get('integrationId') == CHANNEL}


def payload(plan):
    return {'type':'draft','date':dt.datetime.now(dt.timezone.utc).isoformat(),'shortLink':False,'tags':[],
            'posts':[{'integration':{'id':CHANNEL},'settings':{'__type':'x','who_can_reply_post':'everyone','post_type':'post'},
                      'value':[{'content':plan['text'],'image':[]}]}]}


def validate_receipt(receipt, existing, text):
    if not receipt:
        return False
    if receipt.get('status') != 'created':
        raise ValueError('Earlier upload uncertain; reconcile before retrying')
    if not existing or existing.get('state') != 'DRAFT' or existing.get('content') != text:
        raise ValueError('Receipt does not match live draft; inspect manually')
    return True


def guard_pending(journal, reconcile):
    if journal and journal.get('status') == 'pending' and not reconcile:
        raise ValueError('Pending journal: use --reconcile; never repeat accepted Postiz requests')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--apply', action='store_true', help='Create only unscheduled X drafts')
    parser.add_argument('--self-test', action='store_true')
    parser.add_argument('--reconcile', action='store_true', help='Verify a pending journal without creating or changing posts')
    args = parser.parse_args()
    if args.self_test:
        values = plans()
        assert len(values) == 3
        assert all(len(p['text']) <= 280 and p['text'].count(p['url']) == 1 for p in values)
        assert all('https://mauriciosuarez.dev/es/' in p['url'] for p in values)
        sample = payload(values[0]); post = sample['posts'][0]
        assert sample['type'] == 'draft' and post['settings']['post_type'] == 'post'
        assert post['value'][0]['content'] == values[0]['text'] and post['value'][0]['image'] == []
        existing = {'state':'DRAFT','content':values[0]['text']}
        assert validate_receipt({'status':'created','postId':'old'},existing,values[0]['text'])
        assert not validate_receipt(None,None,values[0]['text'])
        for invalid, row in [({'status':'pending'},None),({'status':'created'},None)]:
            try: validate_receipt(invalid,row,values[0]['text'])
            except ValueError: pass
            else: raise AssertionError('Uncertain or missing receipt must block retries')
        try: guard_pending({'status':'pending'},False)
        except ValueError: pass
        else: raise AssertionError('Pending journal must block apply')
        print(f'PASS: {len(values)} review-only X share drafts, canonical links, <=280 chars; draft payload, idempotence and uncertain-retry guards; no network')
        return
    values = plans()
    if not args.apply and not args.reconcile:
        print(json.dumps([{'pilot':p['key'],'characters':len(p['text']),'url':p['url'],'text':p['text']} for p in values],ensure_ascii=False,indent=2))
        return
    STATE.mkdir(parents=True, exist_ok=True, mode=0o700)
    lock_path = STATE / 'lock'
    with lock_path.open('a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        receipts_path = STATE / 'receipts.json'
        journal_path = STATE / 'journal.json'
        receipts = json.loads(receipts_path.read_text()) if receipts_path.exists() else {}
        journal = json.loads(journal_path.read_text()) if journal_path.exists() else None
        pending = bool(journal and journal.get('status') == 'pending')
        guard_pending(journal, args.reconcile)
        if args.reconcile and not pending:
            raise ValueError('--reconcile requires a pending journal')
        before = request('GET', QUERY).get('posts', [])
        before_fp = fingerprint(before)
        if args.reconcile:
            prior = json.loads((STATE/'before.json').read_text())
            current = {p['id']:p for p in before}
            expected = {operation['postId'] for operation in journal['operations']}
            assert len(expected) == len(values) and set(prior) <= set(before_fp)
            assert {k:v for k,v in before_fp.items() if k in prior} == prior, 'A prior X post changed during reconciliation'
            assert set(before_fp)-set(prior) == expected, 'Unexpected or missing Postiz draft; inspect manually'
            for plan in values:
                post_id = next(op['postId'] for op in journal['operations'] if op['pilot'] == plan['key'])
                post = current[post_id]
                assert post.get('state') == 'DRAFT' and post.get('content') == plan['text']
                assert not post.get('releaseId') and not post.get('releaseURL')
                settings = json.loads(post.get('settings') or '{}')
                assert settings.get('post_type') == 'post' and post.get('integration',{}).get('id') == CHANNEL
            journal.update(status='created-and-verified',checkedAt=dt.datetime.now(dt.timezone.utc).isoformat(),
                           reconciliation='API confirms all three exact copies are unscheduled DRAFTs; no request retried')
            tmp=journal_path.with_suffix('.tmp'); tmp.write_text(json.dumps(journal,ensure_ascii=False,indent=2)+'\n'); os.chmod(tmp,0o600); os.replace(tmp,journal_path)
            print(json.dumps({'status':journal['status'],'drafts':[{'pilot':p['key'],'id':next(op['postId'] for op in journal['operations'] if op['pilot']==p['key']),'state':'DRAFT','characters':len(p['text'])} for p in values],'noRetries':True},ensure_ascii=False,indent=2))
            return
        channel = request('GET','/integrations')
        active = [c for c in channel if c.get('id') == CHANNEL and c.get('identifier') == 'x' and not c.get('disabled')]
        if len(active) != 1 or active[0].get('profile') != 'mauroziuxSV':
            raise ValueError('Expected the enabled personal X channel @mauroziuxSV')
        by_id = {p.get('id'):p for p in before}
        for p in values:
            prior = receipts.get(p['key'])
            if validate_receipt(prior, by_id.get(prior.get('postId')) if prior else None, p['text']):
                continue
            if any(post.get('content') == p['text'] for post in before):
                raise ValueError(f'Identical copy already exists in Postiz; inspect first: {p["key"]}')
        journal = {'status':'pending','requestedAt':dt.datetime.now(dt.timezone.utc).isoformat(),
                   'channel':CHANNEL,'target':'draft-only; no scheduling or publishing','before':before_fp,'operations':[]}
        def save(path, data):
            tmp = path.with_suffix('.tmp')
            tmp.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
            os.chmod(tmp,0o600); os.replace(tmp,path)
        save(STATE/'before.json', before_fp)
        save(journal_path,journal)
        for p in values:
            if p['key'] in receipts: continue
            receipts[p['key']]={'status':'pending','sha256':p['sha256']}; save(receipts_path,receipts)
            response=request('POST','/posts',payload(p))
            if not isinstance(response,list) or len(response)!=1 or not response[0].get('postId'):
                raise ValueError('Unexpected Postiz response; inspect live drafts before retrying')
            receipts[p['key']]={'status':'created','postId':response[0]['postId'],'sha256':p['sha256']}; save(receipts_path,receipts)
            journal['operations'].append({'pilot':p['key'],'postId':response[0]['postId'],'sha256':p['sha256'],'type':'draft'})
            save(journal_path,journal)
        after = request('GET',QUERY).get('posts',[])
        after_fp = fingerprint(after)
        new_ids = set(after_fp)-set(before_fp)
        created_this_run = {operation['postId'] for operation in journal['operations']}
        assert new_ids == created_this_run, 'Concurrent or unexpected X post changes; stop and inspect'
        current = {p['id']:p for p in after}
        for p in values:
            ident=receipts[p['key']]['postId']; post=current[ident]
            assert post.get('state')=='DRAFT' and post.get('content')==p['text']
            assert not post.get('releaseId') and not post.get('releaseURL')
        assert {k:v for k,v in after_fp.items() if k not in new_ids} == before_fp, 'Existing X posts changed'
        result={'status':'created-and-verified','checkedAt':dt.datetime.now(dt.timezone.utc).isoformat(),
                'drafts':[{'pilot':p['key'],'id':receipts[p['key']]['postId'],'state':'DRAFT','characters':len(p['text']),
                           'previewURL':f'https://postiz.mauriciosuarez.dev/p/{receipts[p["key"]]["postId"]}?share=true'} for p in values],
                'priorXPostsUnchanged':len(before_fp),'noSchedulingRequested':True}
        journal.update(result); save(journal_path,journal)
        print(json.dumps(result,ensure_ascii=False,indent=2))

if __name__=='__main__': main()
