// 自作の比較図HTMLを紙面用PNGと確認用HTMLに出力する。
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '../../..');
const WIDTH = 720;
const SCALE = 3;

async function main() {
  const requested = process.argv.slice(2);
  const chapters = requested.length ? requested : (await fs.readdir(__dirname))
    .filter(name => /^ex\d+\.cjs$/.test(name)).map(name => path.basename(name, '.cjs'));
  const css = await fs.readFile(path.join(__dirname, 'figures.css'), 'utf8');
  const preview = path.join(ROOT, 'output/html/textbook/exercise-figures');
  await fs.mkdir(preview, { recursive: true });

  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: WIDTH, height: 1300 }, deviceScaleFactor: SCALE });
    for (const chapter of chapters) {
      if (!/^ex\d+$/.test(chapter)) throw new Error(`演習章を ex01 の形式で指定してください: ${chapter}`);
      const figures = require(path.join(__dirname, `${chapter}.cjs`));
      const assets = path.join(ROOT, 'docs/textbook/chapters', chapter, 'assets');
      await fs.mkdir(assets, { recursive: true });
      for (const [id, body] of Object.entries(figures)) {
        if (!id.startsWith(`${chapter}-`) || !/^[a-z0-9-]+$/.test(id)) throw new Error(`不正な図版ID: ${id}`);
        const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8">
  <title>${id} 動作確認図</title><style>${css}</style></head>
  <body><main class="figure" style="width: ${WIDTH}px">${body}</main></body></html>\n`;
        await page.setContent(html);
        await page.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(Array.from(document.images, image => image.decode()));
        });
        const figure = page.locator('.figure');
        const overflow = await figure.evaluate(element => [...element.querySelectorAll('.window, .panel, .connector')]
          .some(box => box.scrollWidth > box.clientWidth + 2));
        if (overflow) throw new Error(`図版の表示が枠幅を超えています: ${id}`);
        const png = await figure.screenshot({ path: path.join(assets, `${id}.png`), animations: 'disabled', scale: 'device' });
        await fs.writeFile(path.join(preview, `${id}.html`), html, 'utf8');
        console.log(`${id}.png（${png.readUInt32BE(16)} × ${png.readUInt32BE(20)} px）`);
      }
    }
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error.stack || error.message); process.exitCode = 1; });
