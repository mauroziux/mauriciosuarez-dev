// Run inside the Postiz container, with draft plans on stdin. No credentials/network.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { plainToInstance } = require('/app/node_modules/class-transformer');
const { validate } = require('/app/node_modules/class-validator');
const base = '/app/apps/backend/dist/libraries/nestjs-libraries/src';
const { XProvider } = require(process.env.POSTIZ_X_PROVIDER || base + '/integrations/social/x.provider.js');
const { XDto } = require(base + '/dtos/posts/providers-settings/x.dto.js');
const { sanitizePostContent } = require('/app/apps/backend/dist/libraries/helpers/src/utils/sanitize.post.content.js');

(async () => {
  const plans = JSON.parse(fs.readFileSync(0, 'utf8'));
  assert(Array.isArray(plans) && plans.length > 0, 'At least one reviewed native article plan');
  for (const plan of plans) {
    const settings = { __type: 'x', who_can_reply_post: 'everyone', post_type: 'article',
      article_title: plan.article_title, article_status: 'published', article_cover: plan.image };
    assert.deepEqual(await validate(plainToInstance(XDto, settings)), []);
    assert.equal(sanitizePostContent(plan.texts[0]), plan.texts[0], 'Exact full body after real Postiz DTO ingestion sanitizer');
    const provider = new XProvider();
    assert.equal(provider.maxLength([], settings), 100000);
    assert.equal(await provider.checkValidity([[]], settings), true);
    provider.getClient = async () => ({});
    provider.signOAuth1 = () => 'mock-authorization';
    let uploads = 0;
    provider.uploadMediaEntries = async (_client, entries, nativeArticle) => {
      assert.equal(nativeArticle, true);
      uploads++;
      if (entries[0].id === 'article-cover') {
        assert.equal(entries[0].media[0].path, plan.image.path);
        return { media: { 'article-cover': ['mock-cover'] } };
      }
      assert.deepEqual(entries[0].media, []);
      return { media: {}, processingIds: [] };
    };
    const [{ pendingData }] = await provider.postPending('root', 'mock-token:mock-secret',
      [{ id: 'root', message: plan.texts[0], media: [], settings }], { profile: 'mauroziuxSV' });
    assert.equal(uploads, 2);
    assert.equal(pendingData.message, plan.texts[0]);
    assert.equal(pendingData.coverMediaId, 'mock-cover');
    const calls = [];
    provider.fetch = async (url, options) => {
      assert.equal(options.method, 'POST');
      calls.push(url);
      if (url === 'https://api.x.com/2/articles/draft') {
        const body = JSON.parse(options.body);
        assert.equal(body.title, plan.article_title);
        assert.equal(body.cover_media.media_id, 'mock-cover');
        const blocks = body.content_state.blocks;
        assert(blocks.some(block => block.type === 'header-two'));
        const converted = blocks.map(block => block.text).join('\n');
        assert(converted.length > 5000, 'Full source body, not a thread summary');
        assert(converted.includes('Publicado originalmente'));
        assert(body.content_state.entities.some(entity => entity.value.data.url === plan.url));
        if (plan.key.startsWith('endpoint-')) {
          assert(converted.includes('Costo: ~5–15 s'));
          assert(converted.includes('GenerateMaintenanceExecutiveReportJob::dispatch($mr->id, $user->id);'));
          assert(converted.includes('no un benchmark reproducible'));
          assert(converted.includes('<env>') && converted.includes('$_SERVER'), 'Literal code tags survive ingestion and native conversion');
        }
        return { json: async () => ({ data: { id: 'mock-article' } }) };
      }
      assert.equal(url, 'https://api.x.com/2/articles/mock-article/publish');
      return { json: async () => ({ data: { post_id: 'mock-published' } }) };
    };
    const result = await provider.finalizePost('mock-token:mock-secret',
      { ...pendingData, attempting: true, confirmed: true }, { profile: 'mauroziuxSV' });
    assert.equal(result.postId, 'mock-published');
    assert.equal(calls.length, 2);
    assert(calls.every(url => url.includes('/articles/')), 'Never use /tweets');
    calls.length = 0;
    const draft = await provider.finalizeArticle('mock-token:mock-secret',
      { ...pendingData, settings: { ...pendingData.settings, article_status: 'draft' } }, { profile: 'mauroziuxSV' });
    assert.equal(draft.postId, 'mock-article');
    assert.equal(calls.length, 1, 'Native X draft must not publish');
  }
  console.log(`PASS: ${plans.length} complete native X Articles, installed DTO, full text/headings/code/table, title/cover, native draft/publish endpoints MOCKED; no network`);
})().catch(error => { console.error(error.message); process.exitCode = 1; });
