---
name: ai-audit-logging
description: Record original prompts and actual final responses in one concise four-field AI Audit Report.
---

# AI audit logging

Use only `docs/audit/ai-audit.md`. Begin with `I use AI tools for the following tasks.` and one shared note: `Thời gian được ghi nhận trong quá trình tương tác (UTC+7).`

Append one sequential `## Interaction NN` for each new interaction. Use exactly four fields in order: **AI Tool Name**, **Date and Time**, **User Prompt**, **AI Output**. Use [assets/audit-entry.md](assets/audit-entry.md); no tables or separate phase audit reports.

Record the actual tool name (Codex here). Format the existing verifiable observation time as `YYYY-MM-DD HH:mm:ss (UTC+7)`, dropping fractional seconds. Never invent a time; if unavailable, write `[Chưa ghi nhận thời gian.]`. Do not repeat time-provenance explanations in entries.

Preserve the complete original prompt and actual final response verbatim, including their internal formatting. Use sufficiently long fenced blocks when necessary to keep embedded headings, tables or fields separate from the audit structure. Prefer inline content and retain only necessary artifact links. If no final response is available, write only `[Chưa ghi nhận phản hồi cuối.]` in AI Output.

Do not record opening commentary, tool logs, capture-process explanations, repeated transcript/metadata warnings, redundant capture links or duplicate content. Remove excess blank lines only outside original prompts and final responses.

Supplement a missing timestamp or final response directly in its existing Interaction. Preserve actual prompt/final-response content and all existing interactions. Do not create another Interaction solely to supplement an old one. Keep captures, snapshots and evidence unchanged.

Check sequential numbering, exactly four fields, original-content preservation and real timestamps. Human Review and AI Critique remain separate. See [references/capture-procedure.md](references/capture-procedure.md). This skill does not authorize other phases or actions.

Before ending every completed repository task, finalize the exact user-facing completion response, save that same text in its Interaction's AI Output, then send it unchanged as the final response. Do not leave the current completed task with an output placeholder or require the user to remind you. If a final response changes before sending, update that same AI Output to match. Missing-output placeholders are only for genuinely unavailable historical output or interrupted/incomplete tasks.
