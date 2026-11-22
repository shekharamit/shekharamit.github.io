---
title: Grounded LLM inference for compliance review
org: TIAA (via Synechron)
year: 2023–24
order: 1
metric: Every LLM claim checked against source
tags: [Gemini, RAG, Dataflow, DLP]
---

**Problem.** Compliance teams wanted LLMs to review recorded conversations, but a
hallucinated finding in a regulated workflow is worse than no finding at all.

**Approach.** I designed an event-driven pipeline on Google Cloud: speech-to-text on
Dataflow, DLP de-identification ahead of any model call, Gemini 1.5 Pro for compliance
inference, then a retrieval step that pulls the original transcript passages and scores
each LLM output against them before it is accepted.

**Outcome.** The system moved from experimentation into production with infrastructure
fully defined in Terraform. <!-- GUESS: add a concrete number if you can share one (volume, review time saved, precision). -->
