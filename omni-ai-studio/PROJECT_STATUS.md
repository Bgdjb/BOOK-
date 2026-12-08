# MEMO Project Status

Updated: 2026-12-08

## Repository state
- Repository: `Bgdjb/BOOK-`
- Working branch: `memo-rebrand`
- App directory: `omni-ai-studio/`
- Default branch is unchanged; no production deployment or merge is authorized.

## Verified from repository files
- Existing Arabic-first PWA shell, Node.js API gateway, FreeLLMAPI/Claude request paths, local IndexedDB vault, local calculator/text/JSON tools.
- Existing tests: `test/server.test.js` and `test/tools.test.js`.
- Existing workflows: `.github/workflows/omni-tests.yml`, `pages.yml`, and `quality.yml`.
- Current UI branding is OMNI, not MEMO.
- PDF/image extraction is not implemented in the current vault flow; those files are stored but not analyzed.
- No `scripts/memo-rebrand.mjs` existed at the start of this work.

## Not yet verified
- Full browser E2E behavior on Android and desktop.
- Live provider connectivity; this requires valid server-side credentials.
- PDF/DOCX extraction, OCR, embeddings, RAG citations, rich document editing, and full canvas design tools.
- Arena AI official API availability.
- Node gateway deployment and production security configuration.

## Change control
- Rebrand script defaults to preview mode. Do not pass `--apply` until its proposed changes have been reviewed and approved.
- Do not merge or deploy without explicit user approval.
