#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

function read(root, relative) {
  const file = path.join(root, relative);
  return fs.existsSync(file) && fs.statSync(file).isFile() ? fs.readFileSync(file, 'utf8') : null;
}
function replaceAll(source, pairs) {
  let output = source;
  for (const [from, to] of pairs) output = output.split(from).join(to);
  return output;
}
export function buildPlan(root) {
  const plan = [];
  const textRules = {
    'index.html': [
      ['OMNI AI — مساعد شخصي متعدد النماذج والأدوات', 'MEMO — Learn. Understand. Create. Remember.'],
      ['OMNI AI — مساعدك الذكي', 'MEMO — مساحة تعلمك وإبداعك'],
      ['OMNI <small>PERSONAL AI</small>', 'MEMO <small>LEARN • CREATE • REMEMBER</small>'],
      ['<span class="logo">O</span>', '<span class="logo">M</span>'],
      ['YOUR PERSONAL AI WORKSPACE', 'LEARN. UNDERSTAND. CREATE. REMEMBER.'],
      ['مساعد واحد، <em>نماذج وأدوات متعددة.</em>', 'تعلم. افهم. أنشئ. تذكّر.'],
      ['OMNI</span>', 'MEMO</span>'],
      ['خادم OMNI', 'خادم MEMO'],
      ['OMNI AI <span>مساعد شخصي متعدد المحركات · تحكم محلي وتحديثات آمنة</span>', 'MEMO <span>Learn. Understand. Create. Remember.</span>']
    ],
    'app.js': [
      ['أنت OMNI، مساعد شخصي عربي متعدد المهام.', 'أنت MEMO، مساعد تعلّم ومعرفة عربي متعدد المهام.'],
      ['خادم OMNI', 'خادم MEMO']
    ],
    'server.js': [
      ['OMNI AI STUDIO listening on', 'MEMO API Gateway listening on'],
      ['OMNI-AI-STUDIO', 'MEMO']
    ],
    'README.md': [
      ['# OMNI AI', '# MEMO'],
      ['OMNI PWA', 'MEMO PWA'],
      ['OMNI does not', 'MEMO does not'],
      ["OMNI's release metadata", "MEMO's release metadata"],
      ['the OMNI access token', 'the gateway access token']
    ],
    'CHANGELOG.md': [
      ['# OMNI AI changelog', '# MEMO changelog'],
      ['OMNI', 'MEMO']
    ],
    'sw.js': [['omni-ai-v2', 'memo-v1']]
  };
  for (const [relative, rules] of Object.entries(textRules)) {
    const before = read(root, relative);
    if (before === null) continue;
    const after = replaceAll(before, rules);
    if (after !== before) plan.push({ path: relative, before, after });
  }
  const manifest = read(root, 'manifest.webmanifest');
  if (manifest !== null) {
    const data = JSON.parse(manifest);
    data.name = 'MEMO — Learn. Understand. Create. Remember.';
    data.short_name = 'MEMO';
    data.description = 'مساحة ذكية للتعلم والفهم وإنشاء المذكرات وحفظ المعرفة';
    data.lang = 'ar';
    data.dir = 'rtl';
    const after = JSON.stringify(data, null, 2) + '\n';
    if (after !== manifest) plan.push({ path: 'manifest.webmanifest', before: manifest, after });
  }
  const pkg = read(root, 'package.json');
  if (pkg !== null) {
    const data = JSON.parse(pkg);
    data.name = 'memo';
    data.description = 'Arabic-first MEMO PWA and Node.js API gateway for learning, books and AI';
    const after = JSON.stringify(data, null, 2) + '\n';
    if (after !== pkg) plan.push({ path: 'package.json', before: pkg, after });
  }
  const icon = read(root, 'icon.svg');
  if (icon !== null) {
    const after = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#9b8cff"/><stop offset="1" stop-color="#65d9e8"/></linearGradient></defs><rect width="128" height="128" rx="30" fill="#101323"/><rect x="17" y="17" width="94" height="94" rx="25" fill="none" stroke="url(#g)" stroke-width="5"/><path d="M31 91V39l33 35 33-35v52" fill="none" stroke="#eef1ff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>\n';
    if (after !== icon) plan.push({ path: 'icon.svg', before: icon, after });
  }
  return plan;
}
export function applyPlan(plan, root) {
  for (const item of plan) fs.writeFileSync(path.join(root, item.path), item.after, 'utf8');
}
function printPreview(plan) {
  if (!plan.length) {
    console.log('MEMO rebrand: no changes needed; files already match the target branding.');
    return;
  }
  console.log('MEMO rebrand preview — no files changed.');
  for (const item of plan) {
    console.log('\n--- ' + item.path);
    console.log('+++ MEMO version');
    const oldLines = item.before.split('\n');
    const newLines = item.after.split('\n');
    const max = Math.max(oldLines.length, newLines.length);
    for (let i = 0; i < max; i++) {
      if (oldLines[i] === newLines[i]) continue;
      if (oldLines[i] !== undefined) console.log('- ' + oldLines[i]);
      if (newLines[i] !== undefined) console.log('+ ' + newLines[i]);
    }
  }
  console.log('\nFiles planned: ' + plan.length);
}
function main() {
  const args = process.argv.slice(2);
  const rootIndex = args.indexOf('--root');
  const root = path.resolve(rootIndex >= 0 ? args[rootIndex + 1] || '.' : 'omni-ai-studio');
  const apply = args.includes('--apply');
  if (args.includes('--help')) {
    console.log('Usage: node scripts/memo-rebrand.mjs --root omni-ai-studio [--apply]');
    process.exit(0);
  }
  const plan = buildPlan(root);
  printPreview(plan);
  if (apply) {
    applyPlan(plan, root);
    console.log('\nApplied ' + plan.length + ' file updates under ' + root);
  } else {
    console.log('\nDry run only. Review this output, then pass --apply to write changes.');
  }
}
const invoked = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (invoked) main();
