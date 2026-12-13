import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const html = read('index.html');
const sw = read('sw.js');
const failures = [];
const check = (condition, message) => { if (!condition) failures.push(message); };

const localAssets = [...html.matchAll(/(?:src|href)="\.\/([^"]+)"/g)].map(m => m[1].split('?')[0].split('#')[0]).filter(Boolean);
check((html.match(/<script\b/g)||[]).length === (html.match(/<\/script>/g)||[]).length, 'Unclosed or malformed script tag in index.html');
check(html.includes('memo-identity.css') && sw.includes('memo-identity.css'), 'MEMO visual identity stylesheet is not linked and cached');
check(html.includes('<script src="./visual-identity-engine.js"></script><script src="./free-tools.js"></script>'), 'Visual identity and free tools scripts are not closed independently');
check(read('app.js').includes("document.addEventListener('click',e=>{const tab=e.target.closest('.tab[data-view]');if(tab)showView(tab.dataset.view)})"), 'Dynamically-created settings tab is not wired to view navigation');
for (const asset of localAssets) check(fs.existsSync(path.join(root, asset)), 'Missing local asset: ' + asset);

const scripts = [...html.matchAll(/<script src="\.\/([^"]+)"/g)].map(m => m[1]);
for (const file of scripts) {
  const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  check(result.status === 0, 'JavaScript syntax error in ' + file + ': ' + (result.stderr || result.stdout));
}

for (const id of ['aiExtraSources', 'aiSourceUrls', 'aiUseWeb', 'aiSourcesOutput']) check(read('ai-studio.js').includes(id), 'Missing multi-source AI feature: ' + id);
for (const action of ['after', 'duplicate', 'delete', 'up', 'down', 'first', 'last']) check(read('page-manager.js').includes('data-page-action="' + action + '"'), 'Missing page action: ' + action);
for (const asset of ['ai-multi-source.css', 'page-manager.js', 'page-manager.css', 'studio-health.js', 'studio-health.css']) {
  check(html.includes(asset), 'Asset is not linked in index.html: ' + asset);
  check(sw.includes(asset), 'Asset is not cached by service worker: ' + asset);
}
check(sw.includes("memo-v54"), 'Service worker cache version was not bumped');
check(read('ai-studio.js').includes('google_search'), 'Google Search grounding option missing');
check(read('ai-studio.js').includes('loadVisualStyleProfile') && read('ai-studio.js').includes('visualProfile.coverIdeas'), 'Visual learning profile is not connected to automatic book generation');
check(read('index.html').includes('free-tools.js') && read('index.html').includes('free-tools.css'), 'Free toolbox assets are not linked');
check(read('sw.js').includes('free-tools.js') && read('sw.js').includes('free-tools.css'), 'Free toolbox assets are not cached');
for (const feature of ['mtText','mtCleanRun','mtJsonRun','mtBase64','mtDecode','mtUrl','mtCsvRun','mtUnique','mtSort','mtCompare','mtContrastOut','csvParse','TextDecoder']) check(read('free-tools.js').includes(feature), 'Free toolbox missing feature: ' + feature);
check(read('index.html').includes('<span class="brand-mark">M</span>') && read('manifest.webmanifest').includes('"short_name": "MEMO"'), 'MEMO identity branding is incomplete');
check(read('index.html').includes('device-companion.js') && read('sw.js').includes('device-companion.css'), 'Device companion assets are not registered');
check(read('device-companion.js').includes('getUserMedia') && read('device-companion.js').includes('book:restore-task'), 'Camera permission and task recovery are missing');
check(read('ai-studio.js').includes('saveMakerDraft') && read('ai-studio.js').includes('BookTasks?.complete'), 'AI maker draft and task persistence are missing');
check(read('ai-provider-hub.js').includes("BookTasks?.begin('توليد صورة')") && read('ai-provider-hub.js').includes("kind:'image'"), 'Image generation task recovery is missing');
check(read('device-companion.js').includes('book_device_profile_v1') && read('device-companion.js').includes('getUserMedia'), 'Per-device identity or explicit camera permission is missing');
check(read('ai-studio.js').includes('aistudio.google.com/app/apikey'), 'Gemini API key help link is missing');
check(read('studio-health.js').includes('IndexedDB'), 'Runtime storage diagnostic missing');
check(html.includes('ai-provider-hub.js') && html.includes('ai-provider-hub.css'), 'AI provider hub is not wired into the app');
check(sw.includes('ai-provider-hub.js') && sw.includes('ai-provider-hub.css'), 'AI provider hub is not cached');
for (const id of ['gemini','openrouter','omniroute','auto/coding','chat/completions','generativelanguage.googleapis.com','aihRun','aihTest','/models']) check(read('ai-provider-hub.js').includes(id), 'AI provider hub missing feature: ' + id);
check(read('ai-provider-hub.js').includes("$('#exportBtn').click()"), 'AI hub PDF flow does not use the existing export pipeline');
check(read('ai-provider-hub.js').includes('function apiBase(c)') && read('ai-provider-hub.js').includes('async function testConnection'), 'OmniRoute endpoint validation or connection test is missing');
check(read('ai-provider-hub.js').includes("base+'/chat/completions'") && read('ai-provider-hub.js').includes("base+'/models'"), 'OmniRoute chat or model discovery endpoint is missing');
check(read('ai-provider-hub.js').includes('http://localhost:20128/v1') && read('ai-provider-hub.js').includes('aihOmniHelp'), 'OmniRoute local setup guidance is missing');
check(html.includes('platform-suite.js') && html.includes('platform-suite.css'), 'Platform onboarding/personalization assets are not linked');
check(html.includes('visual-identity-engine.js') && html.includes('visual-identity-engine.css'), 'Visual identity engine assets are not linked');
check(sw.includes('visual-identity-engine.js') && sw.includes('visual-identity-engine.css') && sw.includes('memo-v54'), 'Visual identity engine is not cached in the new PWA version');
for (const feature of ['bkIdentityModal','bkIdentityNew','bkIdentityDuplicate','bkIdentityUseProject','bkIdentityNavList','bkIdentityEditorList','bkIdentitySectionsList','hiddenNav','hiddenEditor','visualIdentityId']) check(read('visual-identity-engine.js').includes(feature) || read('app.js').includes(feature), 'Visual identity engine feature missing: ' + feature);
check(read('app.js').includes('book:project-open') && read('app.js').includes('visualIdentityId'), 'Project identity assignment is not persisted');
check(read('visual-identity-engine.js').includes("const tools=$$('.pro-tools .tool-group',editor)") && read('visual-identity-engine.js').includes("const groups=$$('.pro-tools .tool-group')"), 'Editor tool collection and reordering must use complete tool-group lists');
check(sw.includes('platform-suite.js') && sw.includes('platform-suite.css') && sw.includes('AI-TOOLS-BRIEF.md'), 'Platform suite assets and AI brief are not cached');
for (const feature of ['bkWelcome','aistudio.google.com/app/apikey','bkShareApp','navigator.share','bkStage','bkSubjects','navigator.storage?.estimate','bkExportBrief']) {
  check(read('platform-suite.js').includes(feature), 'Platform suite missing feature: ' + feature);
}
check(read('AI-TOOLS-BRIEF.md').includes('اتجاهات التوسع') && read('AI-TOOLS-BRIEF.md').includes('حدود تقنية'), 'Portable AI development brief is incomplete');


check(html.includes('project-version-vault.js') && html.includes('project-version-vault.css'), 'Project version vault assets are not linked');
check(sw.includes('project-version-vault.js') && sw.includes('project-version-vault.css'), 'Project version vault assets are not cached');
check(sw.includes('memo-v54'), 'Service worker cache was not bumped for project version vault');
for (const feature of ['saveVersion','restore','compare','MAX_VERSIONS','cleanHtml']) check(read('project-version-vault.js').includes(feature), 'Project version vault missing feature: ' + feature);


check(html.includes('academy-workspace.js') && html.includes('academy-workspace.css'), 'Academy/workspace assets are not linked');
check(sw.includes('academy-workspace.js') && sw.includes('academy-workspace.css'), 'Academy/workspace assets are not cached');
check(sw.includes('memo-v54'), 'Service worker cache version was not bumped for academy/workspace');
for (const feature of ['BOOK ACADEMY','backupObject','exportBackup','importBackup','refreshStorage','requestPersistence','showSaveFilePicker','Google Drive']) check(read('academy-workspace.js').includes(feature), 'Academy/storage feature missing: ' + feature);
check(read('academy-workspace.css').includes('.academy-grid') && read('academy-workspace.css').includes('@media(min-width:1100px)'), 'Responsive academy and desktop layout missing');


check(html.includes('book-100-studio.js') && html.includes('book-100-studio.css'), 'BOOK tool library is not linked');
check(sw.includes('book-100-studio.js') && sw.includes('book-100-studio.css'), 'BOOK tool library is not cached');
for (const asset of ['book-complete-suite.js','book-complete-suite.css','book-brain-engine.js','book-brain-engine.css','book-next-gen.js','book-next-gen.css']) {
  check(html.includes(asset), 'New MEMO asset is not linked: ' + asset);
  check(sw.includes(asset), 'New MEMO asset is not cached: ' + asset);
}

check(read('book-100-studio.js').includes('registeredToolCount!==110'), 'BOOK tool catalog must validate exactly 110 actions');
check(read('ai-studio.js').includes('aiSourcePickerPanel') && read('ai-studio.js').includes('selected.has(Number(r.id))'), 'Per-reference AI source selection is missing');

check(read('styles.css').includes('max-width:100%') && read('office-ribbon.css').includes('overflow:hidden'), 'Mobile width constraints are missing');
check(read('book-100-studio.js').includes('registeredToolCount!==110'), 'Tool count guard missing');

check(html.includes('book-publishing.js') && html.includes('book-publishing.css'), 'Publishing tools are not linked');
check(sw.includes('book-publishing.js') && sw.includes('book-publishing.css'), 'Publishing tools are not cached');
check(sw.includes('memo-v54'), 'Publishing release did not bump the service-worker cache');
for (const feature of ['exportDocx','exportEpub','restoreRecovery','markdownToHtml','saveRecovery']) check(read('book-publishing.js').includes(feature), 'Publishing/recovery feature missing: ' + feature);

check(html.includes('book-library-manager.js') && html.includes('book-library-manager.css'), 'Library manager assets are not linked');
check(sw.includes('book-library-manager.js') && sw.includes('book-library-manager.css'), 'Library manager assets are not cached');
for (const feature of ['batchExtract','async function backup','async function restore','bkRefSearch']) check(read('book-library-manager.js').includes(feature), 'Library manager feature missing: ' + feature);

check(html.includes('command-center.js') && html.includes('command-center.css'), 'Global command center assets are not linked');
check(sw.includes('command-center.js') && sw.includes('command-center.css'), 'Global command center assets are not cached');
for (const feature of ['بحث عميق في المراجع','ابدأ كتاباً جديداً','تصدير الكتاب PDF','bkCommandOverlay','ArrowDown','Escape']) {
  check(read('command-center.js').includes(feature), 'Command center missing feature: ' + feature);
}
check(read('command-center.css').includes('.bk-command-dialog') && read('command-center.css').includes('@media(max-width:620px)'), 'Command center responsive styling missing');
check(html.includes('draft-recovery.js') && html.includes('draft-recovery.css'), 'Automatic draft recovery assets are not linked');
check(sw.includes('draft-recovery.js') && sw.includes('draft-recovery.css'), 'Automatic draft recovery assets are not cached');
check(sw.includes('memo-v54'), 'Service worker cache version was not bumped for MEMO branding');
check(html.includes('<script src="./share-system.js"></script>'), 'Universal share interface is not loaded');
check(sw.includes('./share-system.js') && sw.includes('Universal share target failed'), 'Universal share module is not cached or incoming share handler is missing');
check(JSON.parse(read('manifest.webmanifest')).share_target?.method === 'POST', 'PWA incoming share target is not configured');
const manifest = JSON.parse(read('manifest.webmanifest'));
check(manifest.name.startsWith('MEMO') && manifest.short_name === 'MEMO', 'PWA install name is not MEMO');
check(html.includes('<title>MEMO — استوديو الكتب والمذكرات</title>'), 'Browser title is not MEMO');
check(html.includes('<span class="brand-mark">M</span>'), 'Visible app mark is not MEMO');
check(read('icon.svg').includes('MEMO'), 'App icon artwork is not branded MEMO');
check(read('app.js').includes("new Event('book-studio-ready')"), 'App-ready event for draft recovery is missing');
check(html.includes('experience.js') && html.includes('experience.css') && sw.includes('experience.js') && sw.includes('experience.css'), 'MEMO startup and settings assets are not linked and cached');
check(read('experience.js').includes('bookSettingsBtn') && read('experience.js').includes('BookIdentityEngine?.open'), 'MEMO settings and visual identity actions are missing');
check(html.includes('id="bookSplash"') && read('experience.css').includes('@keyframes splashFloat'), 'Illustrated animated startup screen is missing');
check(manifest.name.startsWith('MEMO') && manifest.short_name === 'MEMO', 'MEMO external app identity is incomplete');
check(html.includes('MEMO') && read('icon.svg').includes('MEMO') && read('experience.js').includes('MEMO'), 'MEMO branding is inconsistent across app shell, icon, and settings');
check(html.includes('memo-hub.js') && html.includes('memo-hub.css') && sw.includes('memo-hub.js') && sw.includes('memo-hub.css'), 'MEMO unified workspace assets are not linked and cached');
check(read('memo-hub.js').includes('memoHubSearch') && read('memo-hub.js').includes('memoHubTasks') && read('memo-hub.js').includes('backupExport'), 'MEMO unified workspace is missing search, task tracking, or backup actions');
for (const feature of ['saveDraft','restoreDraft','DRAFT_KEY','visibilitychange']) check(read('draft-recovery.js').includes(feature), 'Automatic draft recovery missing feature: ' + feature);

check(read('visual-identity-engine.js').includes('data-close') && read('visual-identity-engine.js').includes("const groups=$$('.pro-tools .tool-group')"), 'Visual identity modal close or group selection is broken');
check(read('draft-recovery.js').includes('await del(\'settings\',DRAFT_KEY)') && !read('draft-recovery.js').includes('window.confirm'), 'Draft recovery must be quiet and clear restored drafts');
check(read('app.js').includes('Number.isNaN(Number(id))?id:Number(id)'), 'IndexedDB delete must support string draft keys');
check(read('ai-studio.js').includes('bkQuickMemoPrompt') && read('ai-studio.js').includes('bkQuickMemoGenerate'), 'One-prompt memo generation panel is missing');
check(read('ai-studio.js').includes('await saveBook()') && read('ai-studio.js').includes('حُفظت تلقائياً'), 'Generated memo must be saved automatically');

if (failures.length) {
  console.error('MEMO smoke checks failed:');
  for (const failure of failures) console.error(' - ' + failure);
  process.exit(1);
}
console.log('MEMO smoke checks passed: ' + localAssets.length + ' local assets, ' + scripts.length + ' JavaScript files, feature wiring, and PWA cache.');




for (const asset of ['memo-creative-suite.js','memo-creative-suite.css']) { check(html.includes(asset), 'MEMO creative suite asset is not linked: '+asset); check(sw.includes(asset), 'MEMO creative suite asset is not cached: '+asset); }
for (const feature of ['أدوات المستندات والتنسيق','أدوات الصور والعناصر والتأثيرات','كتاب التعليمات','insertHorizontalRule','insertUnorderedList','memo-inserted-table','brightness(','saturate(','boxShadow','canvasBg','customBorder']) check(read('memo-creative-suite.js').includes(feature), 'Creative suite feature missing: '+feature);
check(sw.includes('memo-v54'), 'Service worker cache version was not bumped for creative suite');

check(!read('book-design-studio.js').includes('BOOK GENIUS'), 'Old BOOK GENIUS label remains in generated cover branding');


for (const asset of ['memo-pro-workspace.js','memo-pro-workspace.css','font-catalog-1000.json']) { check(html.includes(asset), 'MEMO Pro workspace asset is not linked: '+asset); check(sw.includes(asset), 'MEMO Pro workspace asset is not cached: '+asset); }
const fontCatalog=JSON.parse(read('font-catalog-1000.json'));
check(fontCatalog.count===1000 && fontCatalog.fonts.length===1000, 'Font catalog must contain exactly 1000 family entries');
for (const feature of ['استوديو الصور المتقدم','Word المتقدم','مكتبة الخطوط — 1000 عائلة','memo-layer-list','cropApply','applyFilter','findText','replaceText','addToc','addFootnote','memo-font-favs-only','Google Fonts']) check(read('memo-pro-workspace.js').includes(feature), 'MEMO Pro workspace feature missing: '+feature);
check(sw.includes('memo-v54'), 'Service worker cache version was not bumped for MEMO Pro workspace');


check(html.includes('memo-design-studio.js') && html.includes('memo-design-studio.css'), 'MEMO Design Studio assets are not linked');
check(sw.includes('memo-design-studio.js') && sw.includes('memo-design-studio.css') && sw.includes('memo-v54'), 'MEMO Design Studio is not cached offline in the new shell');
for (const feature of ['makeSketch','mdsCanvas','mdsAddFrame','mdsPlay','data-act','download(blob','indexedDB.open','svg:']) check(read('memo-design-studio.js').includes(feature), 'MEMO Design Studio missing capability: '+feature);


check(html.includes('memo-design-catalog.js') && html.includes('memo-design-catalog.css'), 'Professional design catalog assets are not linked');
check(sw.includes('memo-design-catalog.js') && sw.includes('memo-design-catalog.css') && sw.includes('memo-v54'), 'Professional design catalog is not cached in PWA shell');
for (const feature of ['التحديد والتحويل','الرسم المتجهي والأشكال','تحرير الصور والفوتوشوب','النصوص والطباعة','الألوان والتأثيرات','التخطيط والصفحات','التحريك والوسائط','الذكاء الاصطناعي','التصدير والملفات','إمكانية الوصول','قيد التطوير','نزّل MEMO']) check(read('memo-design-catalog.js').includes(feature), 'Professional design catalog missing section/feature: '+feature);
check(read('memo-design-studio.js').includes('destination-out') && read('memo-design-studio.js').includes('mdsGrid') && read('memo-design-studio.js').includes('mdsZoom'), 'Design canvas eraser, grid, or zoom improvement missing');

check(['triangle','arrow','polygon','eyedropper','nearHandle','dblclick','keydown','destination-out'].every(x=>read('memo-design-studio.js').includes(x)), 'Advanced drawing, resize, eyedropper, or keyboard shortcuts missing');
check(read('memo-design-studio.js').includes('snapshot();const scale=Math.min(760/im.width'), 'Image imports are not undoable');

check(['mdsFill','mdsGradient','mds-layer-mini','visible','locked','align-center','createLinearGradient','memoGradient'].every(x=>read('memo-design-studio.js').includes(x)), 'MEMO layers, gradient fills, or alignment tools missing');

check(read('memo-design-studio.js').includes("o.type==='triangle'||o.type==='polygon'") && read('memo-design-studio.js').includes("o.type==='arrow'"), 'Canvas does not render triangle, polygon, or arrow objects');

check(['mdsFilter','mdsBlend','globalCompositeOperation','ctx.filter'].every(x=>read('memo-design-studio.js').includes(x)), 'Per-layer image filters or blend modes are missing');

check(['mdsPreset','794x1123','1080x1920','mdsRotate','rotation*Math.PI/180','mdsFont','mdsWeight','mdsTextAlign','mdsCrop','mdsApplyCrop','cropRatio'].every(x=>read('memo-design-studio.js').includes(x)), 'Artboard presets, rotation, typography, or image crop controls missing');

check(['width:canvas.width','height:canvas.height','value.width','value.height','p.width','p.height','onpointerdown'].every(x=>read('memo-design-studio.js').includes(x)), 'Artboard dimensions or transform history are not persisted');

check(html.includes('id="installBtn"') && !html.includes('id="installBtn" class="btn btn-quiet hidden"'), 'MEMO install button must be visible by default');
check(read('app.js').includes('beforeinstallprompt') && read('app.js').includes('appinstalled') && read('app.js').includes('Add to Home Screen') && read('app.js').includes('Install app'), 'PWA install prompt and manual install guidance are missing');
check(read('styles.css').includes('.memo-install-overlay') && read('styles.css').includes('.memo-install-card'), 'PWA install help dialog styling missing');
check(JSON.parse(read('manifest.webmanifest')).display_override.includes('standalone'), 'PWA standalone display mode missing');

const designStudio = read('memo-design-studio.js');
for (const feature of ['backgroundColor','transparentBackground','mdsArtboardName','mdsBackground','mdsTransparent','mdsJpgQuality','image/jpeg','safeName','Rename layer']) check(designStudio.includes(feature), 'Design studio missing feature: ' + feature);
check(designStudio.includes("version:2,width:canvas.width,height:canvas.height,artboardName"), 'Design project export does not persist artboard settings');
check(sw.includes('memo-v54'), 'Design studio cache version was not bumped');

const designStudioMulti = read('memo-design-studio.js');
for (const feature of ['selectedIndices=new Set()', 'dragSelection', 'data-act="group"', 'data-act="ungroup"', "a==='group'", "a==='ungroup'", "dragMode==='multi'"]) check(designStudioMulti.includes(feature), 'Design studio missing multi-selection feature: ' + feature);
check(sw.includes('memo-v54'), 'Multi-select cache version was not bumped');

const designStudioArrange = read('memo-design-studio.js');
for (const feature of ['distribute-h','distribute-v',"a==='align-left'",'const bounds=o=>',"e.key==='ArrowLeft'",'e.shiftKey?10:1']) check(designStudioArrange.includes(feature), 'Design studio missing arrangement feature: ' + feature);
check(designStudioArrange.includes('selectedIndices.size?[...selectedIndices]:[selected]'), 'Arrangement tools do not support multi-selection');
check(sw.includes('memo-v54'), 'Arrangement cache version was not bumped');

const motionStudio = read('memo-design-studio.js');
for (const feature of ['async function exportWebM()', 'canvas.captureStream(24)', 'MediaRecorder', 'video/webm', "a==='webm'", "webm:lang==='ar'"]) check(motionStudio.includes(feature), 'Motion export missing feature: ' + feature);
check(sw.includes('memo-v54'), 'WebM export cache version was not bumped');

const snapStudio = read('memo-design-studio.js');
check(snapStudio.includes('id="mdsSnap"') && snapStudio.includes('SNAP_SIZE=40') && snapStudio.includes('snapValue(anchor.x+dx)'), 'Grid snapping control or multi-selection snapping is missing');
check(read('sw.js').includes('memo-v54'), 'Grid snapping release did not bump the service-worker cache');
