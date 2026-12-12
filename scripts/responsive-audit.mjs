// Responsive audit: screenshots at 390 / 768 / 1440 px across all page
// templates, plus basic duplicate-content detection (elements only shown
// on mobile vs desktop via Tailwind hidden/lg:hidden/etc classes).
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.AUDIT_BASE_URL || 'http://localhost:3000';
const OUT_DIR = path.resolve('audit-screenshots');
fs.mkdirSync(OUT_DIR, { recursive: true });

// Pages: path + which widths to capture (full set vs reduced per Konstantin's instruction)
const PAGES = [
  { path: '/', name: 'home', widths: [390, 768, 1440] },
  { path: '/blog', name: 'blog-index', widths: [390, 1440] },
  { path: '/blog/brazil-property-taxes', name: 'blog-article', widths: [390, 768, 1440] },
  { path: '/blog/buy-property-brazil-foreigner', name: 'blog-article-2', widths: [390, 1440] },
  { path: '/blog/florianopolis-neighborhoods', name: 'blog-article-3', widths: [390, 1440] },
  { path: '/blog/investor-visa', name: 'blog-article-4', widths: [390, 1440] },
  { path: '/blog/sc-vs-algarve', name: 'blog-article-5', widths: [390, 1440] },
  { path: '/brazil-fit-score', name: 'brazil-fit-score', widths: [390, 1440] },
  { path: '/ideal-regions', name: 'ideal-regions', widths: [390, 1440] },
  { path: '/platform', name: 'platform', widths: [390, 1440] },
  { path: '/visa-path', name: 'visa-path', widths: [390, 1440] },
  { path: '/research/all', name: 'research-all', widths: [390, 1440] },
  { path: '/birth-calculator', name: 'birth-calculator', widths: [390, 1440] },
  { path: '/privacy-policy', name: 'privacy-policy', widths: [390, 1440] },
];

const results = [];

const browser = await chromium.launch();

for (const page of PAGES) {
  for (const width of page.widths) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const pg = await ctx.newPage();
    const url = BASE + page.path;
    try {
      await pg.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
      await pg.waitForTimeout(500);
      const fullHeight = await pg.evaluate(() => document.body.scrollHeight);
      const file = path.join(OUT_DIR, `${page.name}-${width}.png`);
      await pg.screenshot({ path: file, fullPage: true });

      // Detect mobile-only / desktop-only duplicate content blocks.
      const dupInfo = await pg.evaluate(() => {
        const hiddenClasses = ['hidden', 'sm:hidden', 'md:hidden', 'lg:hidden', 'xl:hidden'];
        const candidates = [];
        document.querySelectorAll('[class]').forEach((el) => {
          const cls = el.className?.toString?.() || '';
          const hasResponsiveHide = /(^|\s)(sm:hidden|md:hidden|lg:hidden|xl:hidden)(\s|$)/.test(cls)
            || /(^|\s)hidden\s+\S*:(block|flex|grid)/.test(cls);
          if (hasResponsiveHide) {
            candidates.push({
              tag: el.tagName,
              cls: cls.slice(0, 120),
              text: (el.textContent || '').trim().slice(0, 80),
            });
          }
        });
        return candidates;
      });

      results.push({
        page: page.path,
        width,
        scrollHeight: fullHeight,
        responsiveHideElements: dupInfo,
      });
      console.log(`OK ${page.path} @ ${width}px -> ${file} (height ${fullHeight}px, ${dupInfo.length} responsive-hide elements)`);
    } catch (err) {
      console.error(`FAIL ${page.path} @ ${width}px: ${err.message}`);
      results.push({ page: page.path, width, error: err.message });
    } finally {
      await ctx.close();
    }
  }
}

await browser.close();

fs.writeFileSync(path.join(OUT_DIR, 'audit-report.json'), JSON.stringify(results, null, 2));

// Human-readable summary: home page mobile scroll height vs desktop,
// and any pages with hide-classes (candidate "duplicate content" sites).
const home = results.filter((r) => r.page === '/');
console.log('\n--- Home scroll height by width ---');
home.forEach((r) => console.log(`  ${r.width}px: ${r.scrollHeight}px tall`));

console.log('\n--- Pages with responsive-hide elements (candidates for duplicate mobile/desktop content) ---');
const byPage = {};
for (const r of results) {
  if (r.responsiveHideElements?.length) {
    byPage[r.page] = byPage[r.page] || new Set();
    for (const el of r.responsiveHideElements) {
      byPage[r.page].add(`${el.tag}.${el.cls} :: "${el.text}"`);
    }
  }
}
for (const [page, set] of Object.entries(byPage)) {
  console.log(`\n${page}:`);
  for (const line of set) console.log(`  - ${line}`);
}
