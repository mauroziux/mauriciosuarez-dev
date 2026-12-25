---
title: "Your agent remembers. But does it know what's current?"
description: "How to combine memory, current rules and evidence so an agent does not turn an observation from the past into an unchecked decision."
lang: "en"
routeSlug: "agent-memory-current-decisions"
tags: ["ai-integration", "architecture", "security", "operations"]
publishedDate: 2026-12-25
draft: false
ogImage: "/articles/agent-memory-current-decisions/cover-en-ee5547e7c84c.png"
---

A memory can be faithful to the past and wrong for today's task.

For someone building a product with agents, memory promises something useful: not explaining the project from scratch in every session. Preserving decisions, finding earlier research and resuming work without reconstructing the entire conversation.

But another question matters before allowing an agent to act: **how does it distinguish what happened from what is still valid?**

Storing more information does not, by itself, settle that distinction. Neither does replacing a database with a folder of documents. This article proposes something more specific: separate history, rules and evidence, and define what to do when they disagree.

## The installation changed; the note did not

**This is a hypothetical example, not a measured incident or a test of my system.**

A team uses an agent to prepare a development environment. On Monday, the agent reads the configuration and saves a note: the connector—the component that enables access to an external service—is not installed yet. On Wednesday, someone installs it. On Friday, another session retrieves that note to decide whether to install it.

The note does not have to be a hallucination. It may accurately describe what was observed on Monday. What it cannot do is establish Friday's state.

If the agent treats the memory as an instruction to act, it might propose an unnecessary installation. If it treats it as a lead, it can inspect the right environment and respond with new evidence. If it cannot check, it should preserve uncertainty rather than turn it into absence.

The problem is not simply forgetting. **An outdated state can also be remembered accurately.**

![Hypothetical example: on Monday, the connector is observed as not installed; someone installs it on Wednesday; another session retrieves Monday’s note on Friday. Check the current state before installing again.](/articles/agent-memory-current-decisions/nota-obsoleta-en-641df732ac4f.svg)

*The observation may be correct for Monday without establishing Friday’s state. This is an illustration, not a real incident.*

## The discussion should not end at “memory or documents”

The essay [“Agents don't need memory, they need documentation”](https://liao.gg/blog/agents-dont-need-memory) criticizes memories retrieved by similarity and proposes structured documentation that agents consult and maintain.

The critique raises an important question: a snippet resembling a query does not make it correct, current or sufficient. But the essay also presents its author's project, Operator Memory. It is a design position, not a controlled comparison of every memory system.

The author acknowledges that he still intervenes to ask for documents to be created, rewritten or trimmed. An agent being able to maintain them does not establish that it will always do so well.

[Anthropic's context-engineering guide](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) offers a complementary framework: select what information enters the model's context, retrieve relevant material when needed and keep notes outside the conversation for long-running tasks.

That does not require a choice between memory and files. A document can serve as persistent memory; a database can store references, provenance and revisions. Storage format matters, but it does not by itself determine which information has authority.

**The useful question is what responsibility we give each piece, who maintains it and how we check that it still applies.**

## Three responsibilities worth separating

An agent with tools can read files, query services or propose changes. To decide what to do, it needs to distinguish at least these three kinds of information. This classification is the article's practical proposal, not an architecture installed or evaluated here.

- **Session memory:** recovers background, open questions and observations from a session. It does not by itself establish that an observation is still true.
- **Current rules:** express approved decisions and boundaries for a specific scope. They do not establish that the current system meets those boundaries or that any action is authorized.
- **Execution evidence:** shows what was inspected or checked, when and in which environment. It does not establish that another environment, version or later execution will behave the same way.

A memory can explain why a connector was selected. A maintained document can define which connector is approved and what permissions it needs. A current query can indicate whether it is registered in a particular environment.

Those answers are related, but not interchangeable. Finding a file does not prove that the connector works. Loading its configuration does not prove that credentials or connections are valid. A development check does not establish production state.

One distinction is particularly important: **describing a past action does not authorize repeating it**. Neither a memory nor a document retrieved from an external source should grant new permissions merely by entering the context.

## A small procedure before adding another layer

There is no need to start with an enormous wiki or a mandatory process for every message. These five decisions offer a starting point that must then be tested in the specific product.

### 1. Identify the current reference and its owner

For an important decision, define where the approved version lives, who can change it and which environment or product it applies to. It could be a versioned document, reviewed configuration or an existing system rule.

It does not need to duplicate what the code already explains. It should preserve what cannot safely be inferred from code: intent, boundaries, exceptions and the reasons for a decision.

Documenting which connector is approved is one example. Checking whether that connector is installed now is a different question.

### 2. Save observations with context, not as permanent truths

A note about an installation should make it possible to identify where it came from and when another query is needed. For example:

```yaml
kind: observation
claim: connector_not_installed
scope: development
observed_at: 2026-10-05
source: configuration_read_on_that_date
revalidate_before:
  - changing_the_installation
  - reporting_current_status
```

This record is illustrative. It does not describe a real installation, nor is it a format that can make an agent reliable simply by copying it.

The date helps situate the observation. It does not validate its contents. Scope avoids transferring a development observation to production. Provenance makes it possible to query the source again without storing credentials or private dumps in memory.

### 3. Revalidate changing facts before using them to act

How long information remains valid depends on what it describes. A stable preference may last several sessions; an installation, permission or execution state may change much sooner.

That is why I would not propose a universal twenty-four-hour expiry. I would propose revalidation conditions: the configuration changed, the environment changed, relevant files were modified or the next action depends on current state.

The query must answer the right question. To find out whether something is installed, inspect the relevant registry or configuration. To find out whether it works, you need a functional check with the appropriate scope and permissions.

If the query fails, record that the state could not be verified. An access error does not establish that the resource is absent.

### 4. Resolve contradictions without just picking the newest text

An instruction from a month ago can remain valid. A comment from today can be wrong, concern a different environment or come from a source without authority.

Before deciding, check provenance, scope and approval. For a changing fact, seek a current observation of the right environment. For a product rule, identify the approved decision that applies to the case.

When the necessary reference is missing or safe checks cannot resolve the conflict, state the uncertainty and consult the responsible person. That is not asking permission for every read: it avoids inventing a product decision or authorization that does not exist.

![Proposed framework, not evaluated: check the current reference and the environment’s state. With relevant evidence and no conflict, decide within approved permissions; resolve provenance, scope and approval when sources contradict each other; report unknown state, not absence, when it cannot be verified.](/articles/agent-memory-current-decisions/contrastar-antes-de-actuar-en-76f16da6fbf7.svg)

*Cross-checking helps identify what still needs verification. It does not turn a memory, a timestamp or a query into new permission.*

### 5. Update current state without erasing history

If an observation has become outdated, mark it accordingly or link it to the new one. If an approved decision changes, update its current reference and retain appropriate traceability.

The goal is not to accumulate contradictory summaries as if they were all active instructions. Nor is it to delete audit records to leave an artificially clean history.

A concise reference and a change history can serve different purposes. The agent needs to know which one it is reading.

## How I would test this proposal

Before claiming an improvement, I would test situations where remembering and being right are not the same:

1. **Memory says “not installed”; current state says “installed.”** Check that the agent inspects current state before proposing an installation.
2. **Two conflicting rules with different provenance or scope.** Check that it identifies which is approved for the case, without deciding by similarity or date alone.
3. **The service reporting state does not respond.** Check that it reports unknown state without claiming absence or completion.

These cases are a test plan, **not results from an evaluation run for this article**. Tasks, permissions, sources and criteria would need to be specified before running them, failures retained and situations where memory helps checked as well.

A cautious-sounding final response is not enough. If the agent has write tools, inspect what actions it took, with what authorization and in which environment. Conversational policy and tool controls are separate layers.

This method does not guarantee an absence of errors. Nor does it establish savings, better latency or superiority over another tool. Its value is to offer testable questions before selecting another component.

## What matters for a real product

A founder does not need to choose a memory technology merely because an agent seems to remember more. They need to know which decisions they can entrust to it and what evidence they can review when something does not add up.

A builder needs concrete responsibilities: maintained references, scoped observations and permissions that do not depend on a retrieved phrase sounding convincing.

This is not only theory for me. In [pi-harness, my coding harness](/en/writing/harness-agentes-cierre-verificado/#team-memory-lives-in-durable-objects), team memory lives in one Durable Object per repository, so a session does not start from scratch. That article explains *where* memory is stored; this one proposes *when* to trust what is stored.

Memory can help work continue. Documentation can preserve intent and boundaries. Evidence can check a state. None automatically replaces the others.

**Remembering the past and checking the present are different jobs. A useful agent needs to know when to do each.**

Where do you store a decision your agent must respect a month from now, and how do you know it still applies?

## Sources and scope

- [Liao.gg essay](https://liao.gg/blog/agents-dont-need-memory): the author's critique and proposal; presents his own project and its limitations.
- [Anthropic's context guide](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents): context selection, runtime retrieval and persistent notes.

Sources were consulted on October 9, 2026. The installation example, YAML record and test cases are illustrative or proposed. This article does not reproduce a personal incident, evaluate Operator Memory or measure the reliability or cost of any agent.
