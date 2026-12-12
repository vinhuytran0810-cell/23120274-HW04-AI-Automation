---
name: ai-audit-logging
description: Record actual AI tool names, interaction times, user prompts, and AI outputs in a four-column AI Audit Report with honest capture limitations.
---

# AI audit logging

Use for actual AI interactions within the authorized task. Read the repository audit requirements and use [assets/audit-entry.md](assets/audit-entry.md).

The AI Audit Report must contain exactly these four columns, in order:

| AI Tool Name | Date and Time | User Prompt | AI Output |
| --- | --- | --- | --- |

1. Record the actual AI tool name. Do not guess an unavailable model version.
2. Record an actual timestamp with timezone. If only a clock observation/capture time is available, label it as such in the cell and mark the message timestamp unavailable. Never invent or backdate timestamps.
3. Preserve the exact user prompt and actual AI output. Long content may link to complete transcript files. Keep existing raw captures unchanged.
4. Mark incomplete output captures as `PARTIAL` in the AI Output cell and identify what is missing. Never substitute a summary for an exact transcript or claim access to unavailable historical logs. Use [references/capture-procedure.md](references/capture-procedure.md) for manual capture when needed.

Do not add human review, file manifests, AI decisions, hashes, or any other fields to the report or template. Keep human review separate under `docs/reviews/`; the existing [human-review template](assets/human-review.md) is for that separate record only. Check column count, capture accuracy, and link targets before finishing. Missing information remains explicitly unavailable; never fabricate it. This skill does not authorize later-phase work.
