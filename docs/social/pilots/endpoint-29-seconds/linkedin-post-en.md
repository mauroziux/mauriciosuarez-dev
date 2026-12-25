---
title: "The complete button that made a property administrator wait"
lang: en
format: linkedin-post
status: review-only
draft: true
publish: false
source: src/content/articles/endpoint-29-seconds-en.md
cover: docs/social/pilots/endpoint-29-seconds/cover-en.png
coverAlt: "From an HTTP response of about 29 seconds to under 500 ms: save the state separately from reports and notifications."
---

A property administrator finishes a maintenance job and clicks “complete”. The loading indicator keeps spinning.

In Mantto, my property maintenance and inspection platform, the server took about 29 seconds to start responding. Generating the report seemed to explain the delay. I found it by measuring, not by investigating a support ticket.

But the person closing a job needed confirmation that it was saved. The same request was also generating an AI report, a PDF, emails and a satisfaction survey.

The hidden work was inside the confirmation emails. Preparing attachments meant downloading each photo from R2, one after another, before sending. Roughly ten photos for two recipients meant about twenty downloads—a calculation, not an exact telemetry count.

I kept the protected state change in the request and moved the report and notifications to independent queue jobs.

Independent mattered: an essential email should not depend on an optional PDF succeeding. And if the queue is unavailable after the state is saved, that needs operational follow-up—not a response that makes the user think nothing was saved.

Our internal production record described the response going from about 29 seconds to under 500 ms. One operator, low volume, not a reproducible benchmark. The background work still existed; it no longer blocked confirmation.

The useful question was not just “How do I make this endpoint faster?” It was “What does this person need confirmed before they can move on?”

The full investigation, code and Laravel testing traps:
https://mauriciosuarez.dev/en/writing/endpoint-29-seconds/
