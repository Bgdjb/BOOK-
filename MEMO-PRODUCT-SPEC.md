# MEMO — Product & Technical Brief (8 December 2026)

## 1. Product identity and purpose

**Name:** MEMO  
**Type:** Arabic-first, responsive, installable Progressive Web App (PWA) for creating educational books, study notes, reference libraries, and designed learning material.  
**Main experience:** Android/mobile-first, with desktop browser support.  
**Primary storage model:** Local browser storage (IndexedDB/localStorage) on the current device.  
**Deployment:** GitHub Pages static site: https://bgdjb.github.io/BOOK-/  
**Repository:** https://github.com/Bgdjb/BOOK-

MEMO is intended to combine a document editor, page-layout and visual-design tools, a reference library, educational content creation, and learning utilities in one workspace.

## 2. Current navigation and workspaces

- Studio / dashboard: project entry point, recent work, library and editor shortcuts.
- Learning library: local references and extracted text.
- Book editor: multi-page content authoring, page controls, formatting, layout, and export.
- Learning: basic flashcard generation from stored reference text.
- Motion: educational video scene/script planning. It currently exports a text scenario; it is not an MP4 renderer.
- MEMO Connect: external design inspiration links and search panels for open media libraries, plus locally saved inspiration notes/images.
- MEMO AI assistant: a separate linked workspace in the repository.

## 3. Document editor — existing capabilities

- Multi-page rich-text editing.
- Page presets: A4, A5, Letter, and square.
- Page themes and frame styles, including simple, double, classic, modern, and ornate.
- Per-page frame color and watermark controls (text, opacity, angle, size, color, optional all-pages setting).
- Text formatting: bold, italic, underline, lists, font family, font size, text color, highlighting, alignment, and line spacing.
- Insert text boxes, shapes, tables, and images.
- Select objects and adjust width, rotation, corner radius, layer order, and deletion.
- Undo/redo controls.
- Page navigation and page management modules.
- Print-based PDF output through the browser print dialog.
- Automatic draft recovery and project save/restore modules are present in the repository.

## 4. New advanced Word-inspired workspace

A new section named **MEMO Professional Tools** is loaded inside the book editor. It is an original set of browser-based document tools inspired by common word-processing workflows; it is not Microsoft Word and does not promise complete DOCX compatibility.

### 4.1 Word advanced actions
- Find text in the current page.
- Find and replace text in the current page.
- Count words, non-space characters, and non-empty paragraphs.
- Insert editable page header and footer blocks.
- Insert a page-number label based on the current editor page and current page count at insertion time.
- Generate a simple table of contents from H1/H2/H3 headings on the current page.
- Insert a footnote marker and a footnote text block.
- Insert a two- or three-column text block.
- Toggle browser spellcheck for the active editable page.
- Apply paragraph presets: normal, title, subtitle, and quote.
- Apply table styles: grid, minimal, and accent header.
- Set current-page inner padding / margins.

### 4.2 Word limitations to keep visible
- Find/replace works on text nodes in the active page; it is not a whole-book global search.
- The table of contents is generated from headings on the active page, not from every page in the book.
- Page-number labels are inserted as static text at the time of insertion; they do not automatically renumber after pages are added or reordered.
- Headers and footers are editable blocks in the page content, not a full master-page system.
- Spellcheck uses the browser's available dictionaries and behavior.
- DOCX import/export and full Microsoft Word layout fidelity are not guaranteed by this new workspace.
- The editor relies on browser rich-text behavior; complex pagination and page-break fidelity should be tested in target browsers.

## 5. New Photoshop-inspired visual workspace

This is an original, lightweight web-based object editor for educational page elements. It is not a pixel-level Photoshop replacement.

### 5.1 Layer and object actions
- Detect and list supported page elements such as images, tables, callouts, shapes, and editable text objects.
- Select an item from the layer list.
- Bring selected element forward or send it backward within its parent container.
- Duplicate or delete the selected element.
- Align selected elements left, center, or right using CSS margins.

### 5.2 Image and object effects
- Presets: black-and-white, warm, cool, faded, vivid, vintage, and remove effects.
- Opacity adjustment.
- Brightness, contrast, saturation, and blur adjustments.
- Corner-radius adjustment.
- Blend modes supported by the browser.
- Non-destructive visual crop using CSS clip-path inset controls for top/right/bottom/left.
- Reset selected element styling.

### 5.3 Visual editor limitations
- The crop is a CSS clipping effect; it does not rewrite or export a cropped source image file.
- Filters and blend modes depend on browser CSS support.
- Layer order operations work inside the selected element's immediate parent; this is not a full nested Photoshop layer compositor.
- There is no pixel brush, healing/clone tool, lasso selection, path pen, vector node editor, AI background removal, RAW processing, or professional color-management pipeline in this release.
- Effects should be tested in PDF print output and on Android Chrome; some CSS effects may print differently.

## 6. Font library — 1000 family catalog

- A compact JSON catalog contains exactly 1000 family entries derived from the first 1000 directory entries returned by the public Google Fonts repository ofl directory listing at the time the catalog was prepared.
- The catalog stores family identifiers, display names, a basic category, source label, and a licensing reminder. It does not embed 1000 font binaries.
- The editor provides search, category filtering, a preview text field, favorites saved in localStorage, and an apply-font action.
- When a user selects a font, the workspace requests that family from Google Fonts CSS and applies it to the selected text, or to the active page if no text range is available.
- The catalog is lightweight compared with bundling the font files; font files are downloaded only when selected and therefore require an internet connection the first time.
- Offline mode can still use fonts already installed on the device or previously cached by the browser, but the whole catalog is not a locally bundled offline font pack.
- Only some catalog families include Arabic glyphs. A curated subset is marked as Arabic in the current categories; Arabic text in a font without Arabic glyphs will use fallback fonts.
- Display names are human-readable labels generated from repository directory slugs with selected known-name corrections. Some family names may need verification against the official catalog before treating every entry as production-perfect.
- Do not redistribute font binaries without checking each family's license. Google Fonts states that most families use SIL Open Font License 1.1, while some use Apache 2.0 or Ubuntu Font License; licenses should be checked per family.

Official font references:
- Google Fonts repository and licensing notes: https://github.com/google/fonts
- Google Fonts metadata guide: https://googlefonts.github.io/gf-guide/metadata.html

## 7. Reference library and source workflows

- Local reference library accepts PDF, DOCX, common images, TXT, and Markdown.
- PDF text extraction uses PDF.js when needed.
- Image OCR supports Arabic and English through Tesseract.js when the OCR library/language data are available.
- Extracted text can be previewed and used in book-writing workflows.
- Openverse and Wikimedia Commons search panels are available for open-media discovery; each asset's license and attribution should be reviewed.
- Canva, Pinterest, Adobe Express, Figma, Unsplash, Pexels, Google Drive, and Dropbox are presented as external destinations/inspiration sources. Direct authenticated account sync is not enabled just by linking these sites.
- Inspiration records can include a title, source URL, notes, and an uploaded image stored locally.

## 8. AI and educational authoring

- AI provider hub supports user-configured provider routes documented in the repository README, including Gemini, OpenRouter-compatible routing, Pollinations, and configurable OpenAI-compatible endpoints where available.
- AI features require the user to configure a supported provider and credentials where applicable. Free access, quotas, and availability are not guaranteed.
- Multi-source workflows can use selected local references, pasted notes, and user-provided HTTPS URLs; optional provider grounding may be available.
- Automatic study-book generation can create an editable draft structure with lesson pages, explanations, callouts, tables, and practice questions.
- Generated educational content must be reviewed by a human for accuracy, curriculum alignment, and answer quality before distribution.
- AI does not autonomously train on Canva/Pinterest or copy their protected content; external inspiration is user-directed and should be used to create original work.

## 9. Learning, publishing, and project support

- Basic flashcards can be generated from extracted reference text.
- Visual learning modules include learning blocks and explainer structures described in repository modules.
- Publishing and export helpers are present; PDF export is based on browser print.
- Backup/restore and project version tools are represented in the repository. Test actual backup round-trips on the current release before relying on them as the only copy.
- PWA manifest and service worker provide installability and local asset caching.
- The service worker cache is versioned; the current implementation version is memo-v39 at the time of this brief.

## 10. Privacy, storage, and offline behavior

- Most project data and reference files are stored locally in the current browser profile.
- Clearing browser/site storage can remove locally stored projects and references; users should export backups where available.
- Browser storage limits vary by device, browser, and available disk space. A file picker accepting a large file does not guarantee that the browser can store it.
- Core app shell and selected assets are cached for offline use.
- OCR/PDF libraries, web fonts, AI providers, external searches, and online source discovery may need internet access.
- Do not place provider API keys in source code or commit them to the repository. Client-side API keys are exposed to the browser environment and should be treated as user-managed credentials with provider-side restrictions.

## 11. Quality assurance status and testing priorities

The repository has a GitHub Actions smoke-test workflow. It checks local assets, script wiring, PWA cache entries, and selected feature markers. A passing smoke test is not equivalent to full browser QA.

Required manual tests:
1. Open the live site in Android Chrome and desktop Chrome.
2. Open the editor and verify all three Professional Tools tabs render.
3. Select an image, adjust filters/crop/opacity, save, reload, and inspect whether the changes persist.
4. Test layer selection, duplicate, delete, front/back, and alignment on mixed content.
5. Test Word find/replace, headings, TOC, footnotes, headers/footers, columns, word count, and spellcheck.
6. Test font search, Arabic font filtering, preview, favorites, applying to a selected text range, applying to the page, and fallback when offline.
7. Test PDF printing with headers, footers, tables, crop effects, and columns.
8. Test existing book save/open and backup/restore to ensure no legacy data is lost.
9. Test service-worker update behavior after the cache version bump.
10. Check keyboard access, labels, focus states, mobile touch targets, and long lists.

## 12. Recommended next roadmap for an AI reviewer

Please audit the actual repository code rather than assuming every item in this document is complete. Prioritize:
- Replace deprecated document.execCommand operations with a maintained structured editor model (e.g. ProseMirror/Tiptap or another suitable open-source editor) while preserving existing local projects.
- Add robust DOCX import/export with styles, headers/footers, tables, page breaks, images, and RTL support.
- Implement global multi-page find/replace and dynamic page numbering/TOC.
- Add a real document outline and navigation pane.
- Implement a proper layer model with nested groups, lock/hide, rename, z-index, alignment guides, snapping, multi-select, and undoable transforms.
- Add true image crop UI with draggable handles and export of the cropped result, masks, color adjustments, and image export.
- Add local/offline font downloads for selected fonts, verified family names, Arabic coverage metadata, font licensing metadata, and user-uploaded font support (TTF/OTF/WOFF2 subject to browser support and licensing).
- Improve print pagination, page-break controls, footnote flow, and PDF fidelity.
- Add regression tests for every tool, not only text markers.
- Add accessibility, performance, and IndexedDB quota tests on low-storage Android devices.
- Keep external account integrations OAuth-based and optional; never collect third-party passwords.
- Add a clear capabilities panel distinguishing fully implemented, partially implemented, online-only, and planned features.

## 13. Instructions for the reviewing AI

You are reviewing MEMO as an existing codebase, not designing a new app from scratch.

1. Inspect the repository and compare this brief with the real implementation.
2. Identify non-working controls, duplicate features, broken event handlers, storage bugs, mobile layout issues, and missing error states.
3. Separate findings into: critical bugs, high-value improvements, medium improvements, and future ideas.
4. For every recommendation, explain user value, technical complexity, dependencies, offline impact, storage impact, and testing requirements.
5. Do not claim a feature works merely because a button or label exists. Trace its actual event handler and data persistence.
6. Preserve the MEMO brand and existing IndexedDB data. Do not rename the app.
7. Prefer free and open-source dependencies; do not make a paid API mandatory.
8. Do not embed secrets or API keys in browser code.
9. Work incrementally, commit focused changes, run automated checks, and provide a manual QA checklist.
10. Return a prioritized roadmap with the first 10 changes that would most improve MEMO's usefulness and reliability.


## 14. MEMO Design Studio — offline creative workspace (December 2026)

A standalone design workspace is now wired into the main Studio view through `memo-design-studio.js` and `memo-design-studio.css`.

Implemented in this release:
- Arabic/English toggle for the design workspace and primary app shell labels, including RTL/LTR direction switching for the shell.
- Local canvas with pen, eraser, line, rectangle, ellipse, text, simple automatic numbering, image import, selection and drag movement.
- Flat layer list with selection, duplicate, delete, bring-forward and send-back controls.
- Local image-to-sketch conversion using canvas pixel processing; the original uploaded file is processed in the browser and does not need to be sent to a server.
- Undo/redo, clear, save project as JSON, reopen JSON project, export PNG and basic SVG export for vector shapes/text/paths.
- Frame snapshots and a simple frame preview timeline for rough motion/storyboard work.
- Responsive desktop/mobile layout; the canvas and core editing actions are client-side and designed to work offline after the app shell is cached.
- Local project persistence through IndexedDB.

Current limitations that must remain explicit:
- This is a first local design workspace, not a complete Photoshop replacement. It has a flat object list, not advanced nested layers, masks, smart objects, blend modes, professional color management, or full selection tools.
- Image-to-sketch is a basic monochrome edge/contrast effect, not an AI line-art model.
- Animation is frame preview only; GIF/MP4/WebM export and tween/keyframe interpolation are not implemented yet.
- SVG export currently omits embedded raster images; PNG export includes the canvas render.
- The language switch translates the design workspace and primary shell labels, not every legacy screen and every generated text string.
- No native Windows/macOS executable or Android APK is generated by this commit. MEMO remains an installable PWA; browser installation is available where supported.
- The 1000-font catalog remains a family catalogue with on-demand web font loading, not 1000 bundled offline font files.

Manual QA still required on real Android and desktop browsers: pen/eraser touch, pointer dragging, image upload, sketch conversion, large image storage quota, project restore, PNG/SVG export, frame playback, language direction, and service-worker offline startup.


## 15. MEMO Professional Graphic Design Catalog (December 2026)

The Studio now includes a searchable, bilingual catalog covering selection and transforms; vector drawing and shapes; raster/photo editing; typography; color and effects; layout and publishing; motion and media; AI creative workflows; export formats; and professional workflow/accessibility. Each catalog item is explicitly labeled either **Available now** or **Roadmap**. Roadmap entries are a capability map only and must not be represented as working controls until implemented and tested.

The install panel explains PWA installation on Android and desktop browsers. MEMO remains a Progressive Web App; this release does not generate a native Android APK or a standalone Windows/macOS installer. Offline availability applies to cached app-shell assets and local tools; online AI, remote fonts, and external services still require internet. The drawing workspace also adds grid visibility, zoom sizing, and a true alpha-compositing eraser. Core design features still require broader manual device testing; the catalog does not imply feature parity with commercial suites.


## 16. Layer and fill editing increment (December 2026)

The design canvas now supports per-object opacity, solid and linear-gradient fills for rectangle and ellipse shapes, per-layer visibility toggles, per-layer lock toggles, and alignment of a selected object to the left/center/right of the artboard. Layer visibility and lock metadata are stored with the project; locked items are excluded from direct canvas hit-selection and can be unlocked from the layer list. These are foundational 2D canvas tools, not a replacement for Photoshop's non-destructive layer effects, masks, or multi-object alignment engine.


## 17. Per-layer photo filters and blend modes

Added per-object filter selection (original, grayscale, sepia, contrast, saturation, brightness, and blur) and blend modes (normal, multiply, screen, overlay, darken, lighten). These settings are applied during local canvas rendering and included in project JSON object metadata. Browser canvas support determines exact filter rendering. This is a foundational image-effects set; it does not yet provide Photoshop-grade adjustment layers, curves, masks, RAW development, or retouching tools.


## 18. Artboards, transforms, typography and crop presets

The design workspace adds artboard presets for landscape, A4 portrait/landscape, social square, story 9:16 and video 16:9. Selected objects can be rotated with a degree slider; text objects can set font family from the browser-safe set (Arial, Tahoma, Georgia, Verdana, Courier New, Times New Roman), weight and alignment. Imported images can be center-cropped to square, 4:5 or 16:9 source ratios while preserving the original embedded image data in the project. Artboard width and height are included in the local IndexedDB project record and exported JSON project, so reopening a project restores its canvas dimensions. These are basic canvas transforms and crop presets: rotation handles, freeform crop handles, multi-select transforms, text wrapping, font upload, and precision typography remain future work. Rotation is rendered in the canvas; selection hit-testing is still axis-aligned and may be approximate for rotated objects. SVG export remains a simpler vector export path and does not yet guarantee parity with all canvas-only effects.


## 16. Design Studio improvements — December 9, 2026

The design workspace now also supports:
- Named artboards (up to 60 characters), persisted with the local project and JSON backup.
- Custom artboard background color and transparent-background mode. PNG export preserves transparency when enabled; JPG export composites onto the selected background because JPEG has no alpha channel.
- JPG export with a user-adjustable quality setting (40–100%).
- User-renamable layers; layer names are preserved in the project data.
- Project JSON version 2 includes artboard name, background color, transparency setting, dimensions, objects, and frames. Older projects without these fields continue to load with defaults.

These additions remain browser-based. They do not add PSD/AI compatibility, vector path node editing, group/multi-select, masks, professional color management, or video/GIF export. Browser testing on Android and desktop is still required, especially for large canvas exports and storage limits.


## 17. Multi-selection and layer grouping — December 9, 2026

- Ctrl/Cmd-click on canvas objects or layer rows to build a multi-selection.
- Dragging a multi-selection moves its selected objects together.
- Group selected layers assigns a shared group identifier; Ungroup removes the identifier.
- Duplicate and Delete operate on the current multi-selection. Deletion is blocked if any selected layer is locked.
- Group membership is stored with the project because it is part of each object's data.

This is a foundational grouping implementation, not yet a full nested group hierarchy or independent group transform system. Group-aware selection from a single click, nested groups, multi-object resize/rotate, and distribute tools remain future work.


## 18. Arrangement tools — December 9, 2026

- Align selected objects to the collective left, center, or right edge/axis.
- Distribute three or more selected objects evenly across horizontal or vertical space while preserving the first and last positions.
- Arrow keys nudge selected objects by one canvas unit; Shift+Arrow nudges by ten. Locked items block a nudge operation to avoid partial moves.
- Arrangement actions are undoable and work on multi-selection.

Limitations: distribution currently uses each object's rectangular width/height estimate, not rotated visual bounds; there is no smart snapping, guides-based alignment, or nested group transformation yet.


## 19. Motion export — December 9, 2026

- Added browser-native WebM export from the saved frame sequence using Canvas captureStream and MediaRecorder.
- Frames are shown in sequence at 700 ms per frame; output is recorded at 24 fps with VP9/VP8/WebM MIME fallback where supported.
- The user's current layer selection is restored after export.
- Browser support is feature-detected; unsupported browsers receive an explanation instead of a false success state.

Limitations: this is frame-based animation, not a keyframe/tween engine. Timing is currently fixed, there are no audio tracks or transition interpolation, and export depends on browser MediaRecorder support.


## 20. Grid snapping — December 9, 2026

- Added an optional Snap to Grid toggle alongside the visible grid control.
- With snapping enabled, single-object movement aligns its origin to the 40-canvas-unit grid; multi-selection movement snaps the anchor and preserves relative spacing among selected objects.
- Resize dimensions also snap to the same grid. Snapping is opt-in and does not change existing projects or saved object data.
- This is grid snapping, not smart object-to-object snapping or temporary alignment guides. Rotation-aware bounds are not used.
