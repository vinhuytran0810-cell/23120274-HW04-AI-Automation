# Capturing prompts and outputs

Preserve the exact available prompt and actual AI output. Long content may be stored in transcript files linked from the corresponding table cells. Keep existing raw captures unchanged. Do not claim that excerpts, generated-file lists, or summaries are complete transcripts.

If automatic full capture is unavailable, mark the AI Output cell `PARTIAL` and state which content is missing. After the response finishes, use the chat interface's export/copy function to save the actual interaction under `docs/audit/captures/` in its original export format or UTF-8 text. Include the actual messages and available tool results; identify any omissions. Link that capture from the appropriate cell and call it complete only after checking it.

Use actual message times when available. Otherwise, clearly label an observed clock/capture time and mark the exact message time unavailable in the Date and Time cell. Never reconstruct missing output or timestamps. Do not add metadata fields or extra columns to the four-column report. Human review belongs separately under `docs/reviews/`.
