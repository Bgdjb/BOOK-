'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

function fixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'memo-rebrand-'));
  fs.writeFileSync(path.join(root, 'index.html'), '<title>OMNI AI — مساعدك الذكي</title>\n<span class="logo">O</span>');
  fs.writeFileSync(path.join(root, 'manifest.webmanifest'), JSON.stringify({ name: 'OMNI AI STUDIO', short_name: 'OMNI' }));
  fs.writeFileSync(path.join(root, 'package.json'), JSON.stringify({ name: 'omni-ai-studio', description: 'OMNI AI' }));
  fs.writeFileSync(path.join(root, 'icon.svg'), '<svg>old</svg>');
  return root;
}
test('rebrand preview plans changes without writing files', async () => {
  const { buildPlan, applyPlan } = await import('../../scripts/memo-rebrand.mjs');
  const root = fixture();
  try {
    const before = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    const plan = buildPlan(root);
    assert.ok(plan.length >= 4);
    assert.equal(fs.readFileSync(path.join(root, 'index.html'), 'utf8'), before);
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
});
test('rebrand apply updates branding and is idempotent', async () => {
  const { buildPlan, applyPlan } = await import('../../scripts/memo-rebrand.mjs');
  const root = fixture();
  try {
    const plan = buildPlan(root);
    applyPlan(plan, root);
    assert.match(fs.readFileSync(path.join(root, 'index.html'), 'utf8'), /MEMO/);
    assert.equal(JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8')).short_name, 'MEMO');
    assert.equal(JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).name, 'memo');
    assert.equal(buildPlan(root).length, 0);
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
});
