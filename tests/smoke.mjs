import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const html = read('index.html');
const sw = read('sw.js');
const failures = [];
const check = (condition, message) => { if (!condition) failures.push(message); };

const localAssets = [...html.matchAll(/(?:src|href)="\.\/([^"]+)"/g)].map(m => m[1]).filter(Boolean);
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
check(sw.includes("book-studio-v12"), 'Service worker cache version was not bumped');
check(read('ai-studio.js').includes('google_search'), 'Google Search grounding option missing');
check(read('studio-health.js').includes('IndexedDB'), 'Runtime storage diagnostic missing');\ncheck(html.includes('ai-provider-hub.js') && html.includes('ai-provider-hub.css'), 'AI provider hub is not wired into the app');\ncheck(sw.includes('ai-provider-hub.js') && sw.includes('ai-provider-hub.css'), 'AI provider hub is not cached');\nfor (const id of ['gemini','openrouter','pollinations','chat/completions','generativelanguage.googleapis.com','aihRun']) check(read('ai-provider-hub.js').includes(id), 'AI provider hub missing feature: ' + id);\ncheck(read('ai-provider-hub.js').includes("$('#exportBtn').click()"), 'AI hub PDF flow does not use the existing export pipeline');

if (failures.length) {
  console.error('BOOK STUDIO smoke checks failed:');
  for (const failure of failures) console.error(' - ' + failure);
  process.exit(1);
}
console.log('BOOK STUDIO smoke checks passed: ' + localAssets.length + ' local assets, ' + scripts.length + ' JavaScript files, multi-source AI, page manager, health panel, and PWA cache.');
