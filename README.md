# BOOK GENIUS 📚

Arabic-first PWA for creating and editing study books, collecting PDF/image/text references, and building a reusable design knowledge library.

## Current MVP (0.1)
- Responsive Arabic RTL workspace for Android and desktop.
- Installable PWA shell and basic offline app caching.
- Local IndexedDB storage for book projects and notes.
- Multiple editable pages with basic rich-text formatting.
- Three page styles and browser print-to-PDF export.
- Reference catalog for PDF, image, Markdown and text files.
- Text extraction for plain text/Markdown references.

## Important current limitations
- PDF and image files are catalogued as references but their content is not yet extracted or stored in this MVP.
- OCR, PDF parsing, AI-assisted learning, reusable design-pattern extraction, cloud sync and advanced layout controls are planned next.
- No third-party AI service is called; no API keys are required.

## Run locally
Serve this folder over HTTPS or localhost. GitHub Pages is supported. Open `index.html` for a basic preview; PWA installation and service worker require a secure context.

## Roadmap
1. PDF text extraction and page previews.
2. Image OCR and visual design reference capture.
3. Searchable knowledge memory with source attribution.
4. Template and component library learned from user-approved references.
5. Full page layout editor: columns, images, tables, shapes, headers/footers.
6. Optional AI provider adapters with user-controlled keys and clear free-tier limits.
7. Export improvements, backups, and optional cloud sync.

## Privacy
References and projects in this version are kept in the browser's local IndexedDB. Clearing browser site data can remove them. Export/backup support is planned.
