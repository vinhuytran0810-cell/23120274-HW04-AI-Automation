# Concise audit recording

Use only `docs/audit/ai-audit.md`. Keep the declaration and one shared observation-time note at the beginning.

For each genuinely new interaction, append the next numbered entry with only AI Tool Name, Date and Time, User Prompt and AI Output. Use real verifiable observation times in `YYYY-MM-DD HH:mm:ss (UTC+7)`, without milliseconds or per-entry explanations. If a time is unavailable, write `[Chưa ghi nhận thời gian.]`; never guess.

Copy the complete original prompt and actual final response verbatim. Preserve internal whitespace and formatting; use sufficiently long fenced blocks when needed. Retain necessary artifact links. If the final response is unavailable, AI Output contains only `[Chưa ghi nhận phản hồi cuối.]`.

Do not add opening commentary, tool logs, capture/export explanations, repeated transcript/metadata warnings or redundant capture links. Remove extra blank lines only outside original content.

When missing time or a final response becomes accessible, supplement its existing field directly. Do not append an Interaction merely for that supplement. Keep all existing interactions and original prompt/final-response content.

Keep existing captures, snapshots and evidence unchanged. Do not create separate audit reports, auxiliary capture documents or scripts just to simplify an audit. Human Review and AI Critique remain separate.

Before ending every completed repository task, finalize the exact user-facing completion response, save that same text in its Interaction's AI Output, then send it unchanged as the final response. Do not leave the current completed task with an output placeholder or require the user to remind you. If a final response changes before sending, update that same AI Output to match. Missing-output placeholders are only for genuinely unavailable historical output or interrupted/incomplete tasks.
