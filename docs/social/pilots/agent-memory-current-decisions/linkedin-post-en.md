---
title: "Your agent remembers Monday. Your product needs an answer for Friday."
lang: en
format: linkedin-post
status: review-only
draft: true
publish: false
source: src/content/articles/agent-memory-current-decisions-en.md
articleURL: "https://mauriciosuarez.dev/en/writing/agent-memory-current-decisions/"
cover: docs/social/pilots/agent-memory-current-decisions/cover-en.png
coverAlt: "Conceptual illustration: remembering is not enough. Memory provides history, rules provide authority, and evidence provides observation. Light blue-gray panels and crimson accent. Proposed framework, not an agent evaluation."
---

Your agent remembers Monday. Your product needs an answer for Friday.

Imagine a team using an AI agent to prepare a development environment. On Monday, it records that a connector—the component that gives it access to an external service—is not installed. Someone installs it on Wednesday. On Friday, another session retrieves Monday’s note and considers installing it again.

This is a hypothetical example, not an incident I measured.

The note can be accurate about Monday and still be the wrong basis for Friday’s action. More memory does not, by itself, settle that difference. Neither does replacing a database with a folder of documents.

I propose separating three responsibilities:

• Memory: what happened and why a decision was made.
• Current rules: what is approved, for which scope, and by whom.
• Execution evidence: what was checked, when, and in which environment.

A past action does not grant permission to repeat it. And if the current-state check fails, the answer is “unknown”—not “absent”.

The practical starting point is small: identify the approved reference and its owner, record provenance and scope, revalidate changing facts before acting, resolve contradictions beyond “the newest note wins”, and update current state without erasing history.

This is a proposed procedure, not a benchmark result or a guarantee. I outline three tests I would run before claiming it helps: an outdated installation note, conflicting rules, and an unavailable state service.

The full article contrasts Liao.gg’s documentation argument with Anthropic’s context-engineering guide, and includes an illustrative record and two diagrams:
https://mauriciosuarez.dev/en/writing/agent-memory-current-decisions/

Where do you keep a decision your agent must respect a month from now—and how do you check that it still applies?
