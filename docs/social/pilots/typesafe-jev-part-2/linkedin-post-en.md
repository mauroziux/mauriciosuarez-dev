---
title: "The second model answered. Was it right?"
lang: en
format: linkedin-post
status: review-only
draft: true
publish: false
previousDistribution: unknown
scheduled: false
source: "https://mauriciosuarez.dev/en/writing/typesafe-jev-part-2/"
sourceDate: "2026-10-02"
articleURL: "https://mauriciosuarez.dev/en/writing/typesafe-jev-part-2/"
cover: docs/social/pilots/typesafe-jev-part-2/cover-en.png
coverAlt: "The LLM failed; Jev kept classifying. Parallel paths show a generic unclear fallback and Jev shadow categories: quote, complaint, payment. Jev responded in 128 of 131 turns when the main provider was unavailable. Availability is not accuracy; 703 observed turns from 105 phone numbers, with no customer-facing actions."
---

The second model answered when the main provider didn't. That still doesn't tell us whether it was right.

Following my earlier laboratory test, we ran TypeSafe's Jev beside MaltaClean's WhatsApp concierge for cleaning bookings. Jev returns structured classifications rather than customer replies.

The October 2 snapshot covers 703 turns from 105 phone numbers over eleven days, September 20–October 1. These are turns, not 703 independent observations.

It ran in shadow mode: the existing LLM continued serving customers. Jev's output didn't change replies, create bookings, or authorize actions.

In the revised-question segment, the main pipeline reported its provider unavailable on 131 turns. Jev returned classifications on 128 of them—97.7% availability within that subset.

That is a signal worth investigating, not 97.7% accuracy. We haven't independently established that those 128 classifications were correct or that they would improve service. Both paths also share infrastructure; this isn't proven redundancy against every outage.

Another easy mistake: comparing 94.2% laboratory accuracy with 26.7% real-traffic agreement. One uses labeled synthetic cases. The other measures agreement with an existing pipeline, including its fallbacks. Disagreement alone cannot tell us which system is right.

My decision at that cutoff:
• No replacement of the main LLM on this evidence.
• Keep evaluating small questions and a second opinion in shadow.
• Review real cases independently before treating a fallback classification as useful triage.

The trial didn't demonstrate higher sales, measured production savings, or faster customer service. More days of model disagreement won't answer those questions without better labels and outcome measures.

Part 2, with the separate cohorts, input differences, timings, costs, and evaluation limits:
https://mauriciosuarez.dev/en/writing/typesafe-jev-part-2/

What evidence would you require before promoting a shadow signal into a decision your customers experience?
