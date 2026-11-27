// 把 campaigns/ 下的規則檔與 SKU 對應寫進 index.html 的 CAMPAIGNS 區塊。
// 用法：node tools/build-campaigns.js
// 每個檔期一組：{slug}.rules.json（必要）＋ {slug}.skumap.json（可省略）
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIR = path.join(ROOT, 'campaigns');
const HTML = path.join(ROOT, 'index.html');

const slugs = fs.readdirSync(DIR).filter(f => f.endsWith('.rules.json')).map(f => f.replace(/\.rules\.json$/, '')).sort();
const list = slugs.map(slug => {
  const rules = JSON.parse(fs.readFileSync(path.join(DIR, slug + '.rules.json'), 'utf8'));
  const skuPath = path.join(DIR, slug + '.skumap.json');
  const skuMap = fs.existsSync(skuPath) ? JSON.parse(fs.readFileSync(skuPath, 'utf8')) : {};
  if (!rules.campaignName) throw new Error(slug + '：缺 campaignName');
  return { slug, campaignName: rules.campaignName, rules, skuMap };
});

const names = new Set();
for (const c of list) {
  if (names.has(c.campaignName.trim())) throw new Error('活動名稱重複：' + c.campaignName);
  names.add(c.campaignName.trim());
}

const block = '/*@@CAMPAIGNS-BEGIN@@*/\nconst CAMPAIGNS = ' + JSON.stringify(list, null, 1) + ';\n/*@@CAMPAIGNS-END@@*/';
const html = fs.readFileSync(HTML, 'utf8');
const re = /\/\*@@CAMPAIGNS-BEGIN@@\*\/[\s\S]*?\/\*@@CAMPAIGNS-END@@\*\//;
if (!re.test(html)) throw new Error('index.html 找不到 CAMPAIGNS 標記');
fs.writeFileSync(HTML, html.replace(re, () => block), 'utf8');
console.log('已寫入 ' + list.length + ' 個檔期：' + list.map(c => c.slug).join(', '));
