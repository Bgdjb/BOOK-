# MEMO 📚

## Version 0.9 — Academy, Workspace & Device Storage
- Added a searchable in-app academy with categorized lessons and practical exercises for editor, design, references, AI-assisted books, export, and backup.
- Added a responsive desktop/mobile workspace refresh, searchable editor tools, and clearer navigation.
- Added storage quota estimates, optional persistent-storage request, full JSON backup/restore for books, references, and settings, plus native save-picker support where available.
- Added a Google Drive handoff guide using user-managed backup upload/download. Direct OAuth sync is not enabled and no credentials are collected.
- Academy pages and core UI are precached for offline use; online-only PDF/OCR/AI providers remain subject to their own connectivity needs.


## Version 0.8 — BOOK Design Library
- Added a searchable 110-action toolbox across typography, page design, diagrams, page management, learning blocks, and export helpers.
- Added responsive ribbon and mobile editor sizing refinements.
- Added 22 additional font choices (Arabic and Latin families); web fonts load when connected, with system fallbacks offline.
- Added a per-reference source picker for the automatic study-book creator. Users can select individual extracted local references or use Mix to include all selected references, plus their own notes and optional Google Search grounding.
- Added visual explainer blocks including step flows, timelines, learning pyramids, comparison tables, cards, and formula panels.



MEMO is an Arabic-first PWA for learning, creating and editing study books and keeping source references locally.


## Version 0.7 — Unified AI Provider Hub
- Added one AI hub for Gemini text generation, OpenRouter free text-model routing, Pollinations text/image generation, and configurable OpenAI-compatible text endpoints.
- Provider API keys are entered by the user and held in sessionStorage for the current browser session only; no keys are embedded in the repository. Pollinations browser usage must use a user-authorized temporary key through Pollinations Pay/OAuth, not an account-admin secret.
- Added direct insertion of generated text and image assets into the active book page.
- Added a PDF action that reuses the existing multi-page print/export pipeline; users choose “Save as PDF” in the browser print dialog.
- Free availability is not guaranteed: providers may require accounts, keys, quotas, or paid usage. The UI warns users and does not claim unlimited free access.

## Version 0.6 — Multi-Source Research & Page Management
- Added a multi-source panel for local extracted references, pasted notes, and user-provided HTTPS reference URLs.
- Optional Gemini Google Search grounding can return source links; grounded links are shown in the app and appended as a references page when returned by the API.
- Google Search grounding may be subject to provider availability, quotas, and charges; users must review sources and generated educational content before publishing.
- Added page actions to insert after the current page, duplicate, delete, reorder, and move pages to the beginning or end.
- Added a non-destructive System Health panel for checking core editor controls, local IndexedDB stores, PWA registration, and connectivity.

## Version 0.5 — Automatic AI Study-Book Drafts
- Added an automatic study-book creator inside the book editor.
- Generates a structured, editable multi-page draft from a user brief using Google Gemini API.
- Can include extracted text from the local reference library as source material.
- Produces a cover/introduction plus lesson pages with paragraphs, callouts, lists, tables, and practice questions.
- Generated content is escaped and rendered from a constrained JSON structure; it is not inserted as arbitrary model-provided HTML.
- Gemini API key is kept in sessionStorage for the current browser session and sent to Google's Gemini API. It is not embedded in the repository or stored in the app database.
- Requires the user to supply their own Google AI Studio API key and an internet connection. Provider quotas, model availability, and possible charges depend on Google's current terms and account.
- AI-generated educational content is a draft: users should review factual accuracy, curriculum alignment, and answer keys before publishing.

## Version 0.4 — Pro Editor
- Independent page frames: none, simple, double, classic, modern, and ornate; blank frame-only pages.
- Per-page watermark text with opacity, angle, size, color, and an apply-to-all-pages option.
- A4, A5, Letter, and square page presets.
- Extended formatting: font family, text highlight, alignment, line spacing, and rich-text commands.
- Insert text boxes, shapes, tables, and images; select objects to resize, rotate, round corners, reorder, or delete.
- Print/PDF export carries each page's frame, watermark, and page size.

## Version 0.2
- Arabic RTL responsive workspace for Android and desktop.
- Installable PWA shell with offline app caching.
- IndexedDB local storage for projects, notes, and original reference files.
- Multi-page rich-text editor with three page themes and print-to-PDF export.
- Reference library stores original PDF, image, and text files. The file picker accepts files up to 3 GB, but actual IndexedDB capacity depends on browser quota and available device storage.
- PDF text extraction using PDF.js (loaded on demand).
- Arabic/English image OCR using Tesseract.js (loaded on demand; requires internet for first library download).
- Extracted text can be previewed and inserted into the book editor.

## Current limitations
- OCR quality depends on image clarity and language data; scanned PDFs that contain only images may need OCR per page in a later iteration.
- The app can analyze saved design references and remember palettes, but it does not yet train a custom model or automatically reproduce complex design systems.
- Full Photoshop-level pixel editing, advanced crop tools, arbitrary layer panels, cloud sync, robust backup/restore, and AI provider integrations remain on the roadmap.
- PDF/image extraction downloads open-source processing libraries from public CDNs; the user's documents remain in browser storage and are not uploaded by this app.

## Deploy
The GitHub Actions workflow publishes the static site to the `gh-pages` branch. In the repository, open **Settings → Pages**, select **Deploy from a branch**, choose `gh-pages` and `/ (root)`, then Save. The Pages site URL will appear in that settings panel.

## Run locally
Serve this folder over HTTPS or localhost. PWA installation and service workers require a secure context.

## Privacy and storage
Files and projects are stored in the browser's IndexedDB on the current device. Clearing browser site data can delete them. Export/backup is not yet implemented; do not use this early version as the only copy of important documents.


## Version 1.0 — Onboarding & Personal Workspace
- Added first-run API key guidance for Google AI Studio, with a reusable in-app guide and explicit security/quota warnings.
- Added workspace identity controls for app colors, width, density, and interface scale.
- Added learning profile settings for education stages, age bands, subjects, and custom domains.
- Added native app sharing with clipboard fallback and browser storage quota reporting/persistent-storage request.
- Added `AI-TOOLS-BRIEF.md`, a portable project brief for external AI coding tools.
- These settings configure the workspace; they do not magically add verified curricula, increase device storage, or make a static PWA a secure API-key backend.


## Version 1.1 — Visual Identity Engine
- Added multiple reusable visual identity profiles with create, duplicate, rename, delete, and reset actions.
- Added live controls for the workspace palette, typography, UI scale, density, corner radius, and page-list position.
- Added navigation reordering and visibility controls, plus reordering/hiding of editor work areas and advanced tool groups.
- Saved each book's selected visual identity in its local project record and restore it when reopening that project.
- Added responsive identity controls for mobile and desktop and registered assets in the offline PWA cache.
- Identity profiles are stored in browser local storage on the current device; they are not automatically synced between devices.


## OMNI AI STUDIO — standalone AI workspace
- Added an installable Arabic-first PWA at `/omni-ai-studio/`, linked from the MEMO header.
- Includes a Node.js gateway for FreeLLMAPI model discovery and chat completions, plus an optional server-side Claude API route.
- Provider credentials are environment variables on the Node server, never hardcoded in browser files.
- GitHub Pages serves the PWA only; deploy the Node gateway separately and configure its URL in OMNI Settings for live AI calls.
- Android and desktop installation use the PWA manifest and service worker. See `omni-ai-studio/README.md` for setup and test instructions.


## MEMO Professional Workspace — 2026-12-08
- Added a Photoshop-inspired object/image workspace with layer selection, ordering, duplicate/delete, image filter presets, opacity, brightness, contrast, saturation, blur, clipping-based crop, blend modes, and corner radius. These are CSS-based editing features, not pixel-level Photoshop tools.
- Added Word-inspired tools for page search and replace, word/character/paragraph count, editable headers/footers, static page-number labels, heading-based TOC for the current page, footnotes, columns, browser spellcheck, paragraph styles, table styles, and page margins.
- Added a 1000-family font metadata catalog with search, categories, preview, favorites, and on-demand Google Fonts CSS loading. Font binaries are not bundled; first-time download requires internet, and only a subset of the catalog is marked as Arabic-supporting.
- Added MEMO-PRODUCT-SPEC.md as a detailed current-state brief and AI review checklist. It explicitly separates current capabilities from limitations and roadmap items.


## MEMO Design Studio — December 2026
- Added an offline-first local drawing workspace: pen, eraser, line, rectangle, ellipse, text, numbering, image import, object selection/movement, flat layer list, duplicate/delete/front/back, undo/redo.
- Added local photo-to-sketch conversion, JSON project save/open via IndexedDB, PNG export, basic SVG export, frame snapshots and simple motion preview.
- Added Arabic/English workspace language toggle with RTL/LTR direction and translated primary shell labels.
- Core drawing/editing runs locally after the PWA shell is cached. AI features still require a connection. SVG export currently excludes raster images; animation export is not implemented.


### Professional graphic design catalog
- Added a searchable Arabic/English catalog of design capabilities across vector, raster/photo, typography, color, layout, motion, AI, export, and pro workflow categories.
- Every catalog item is labeled **Available now** or **Roadmap** to distinguish working functionality from future scope.
- Added PWA installation guidance for Android and desktop, plus drawing grid, zoom, and transparent eraser improvements.
- MEMO remains an installable PWA, not a native APK or standalone desktop installer. Core cached tools can work offline; AI and external services need internet.


### Layer editing increment
- Added per-layer visibility and locking controls, object opacity, solid/linear gradient fills, and selected-object alignment to the canvas.
- Layer visibility/lock settings are stored with project data. Advanced masks, multi-selection transforms, and PSD compatibility remain future work.


### Photo effects
- Added local per-layer photo filters (B&W, sepia, contrast, vivid, brightness, blur) and blend modes (multiply, screen, overlay, darken, lighten).
- Effects are rendered in the canvas and saved with the project; advanced adjustment layers, masks, RAW and retouch tools remain future work.


### MEMO Design Studio — latest editor increment

Added canvas presets (A4 portrait/landscape, social square, story and video), per-object rotation, text font/weight/alignment controls, and center-crop presets for imported images (square, 4:5 and 16:9). Artboard dimensions are saved with the local project and JSON export. These are local browser canvas features; see `MEMO-PRODUCT-SPEC.md` for current limitations and manual QA requirements. Service worker cache: `memo-v45`.
