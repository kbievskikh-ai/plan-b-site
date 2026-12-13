// design/pwa-icons/icon-*.svg (B в кривых) -> PNG набор + iOS-сплэши. Запуск: node scripts/render-pwa-icons.mjs
import { chromium } from 'playwright';
import fs from 'fs';
const D = 'design/pwa-icons', O = 'public/pwa';
const browser = await chromium.launch();
const page = await browser.newPage();
async function shot(html, w, h, out) {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(`<html><body style="margin:0;background:transparent">${html}</body></html>`);
  await page.screenshot({ path: out, omitBackground: false, clip: { x: 0, y: 0, width: w, height: h } });
}
const inner = (svg) => svg.replace(/<svg[^>]*>/, '').replace('</svg>', '');
for (const name of ['invest', 'rental']) {
  const svg = fs.readFileSync(`${D}/icon-${name}.svg`, 'utf8');
  const stretch = svg.replace(/width="512" height="512"/, 'width="100%" height="100%"');
  const sizes = { 'icon-192': 192, 'icon-512': 512, 'apple-touch-icon-120': 120, 'apple-touch-icon-152': 152, 'apple-touch-icon-167': 167, 'apple-touch-icon-180': 180, 'favicon-32': 32 };
  for (const [k, s] of Object.entries(sizes)) {
    await shot(`<div style="width:${s}px;height:${s}px">${stretch.replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ')}</div>`, s, s, `${O}/${name}-${k}.png`);
  }
  // maskable: полный фон на весь холст, содержимое (рамка + B) сжато до 80% safe zone
  const bg = svg.match(/<rect width="512" height="512"[^>]*\/>/)[0];
  const rest = inner(svg).replace(bg, '');
  const defs = svg.match(/<defs>[\s\S]*?<\/defs>/)[0];
  const body = rest.replace(defs, '');
  await shot(`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${defs}${bg}<g transform="translate(256 256) scale(0.8) translate(-256 -256)">${body}</g></svg>`, 512, 512, `${O}/${name}-maskable-512.png`);
}
// iOS-сплэш: навы-градиент, рамка + B золотом по центру (из invest-иконки)
const inv = fs.readFileSync(`${D}/icon-invest.svg`, 'utf8');
const defs = inv.match(/<defs>[\s\S]*?<\/defs>/)[0];
const bg = inv.match(/<rect width="512" height="512"[^>]*\/>/)[0];
const mark = inner(inv).replace(defs, '').replace(bg, '');
const splash = [[1320,2868],[1206,2622],[1290,2796],[1179,2556],[1284,2778],[1170,2532],[1125,2436],[1242,2688],[828,1792],[750,1334]];
for (const [w, h] of splash) {
  const s = Math.round(w * 0.42);
  await shot(`<div style="width:${w}px;height:${h}px;background:linear-gradient(180deg,#27406B,#091120);position:relative"><svg viewBox="100 100 312 340" width="${s}" height="${Math.round(s*340/312)}" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)">${mark}</svg></div>`, w, h, `${O}/splash-${w}x${h}.png`);
}
await browser.close();
console.log('done');
