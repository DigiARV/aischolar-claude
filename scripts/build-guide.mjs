/**
 * Builds public/guides/10-ai-prompts.pdf from content/guide.ts.
 * Dev-only tool, not part of the site build. Needs Node 22.18+ (runs .ts imports) and Playwright with Chromium:
 *   npm i -D playwright-core   (or use any global install)  then  node scripts/build-guide.mjs
 * Set CHROMIUM_PATH if Chromium isn't in Playwright's default location.
 */
import { readFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const { guide, guidePrompts, guideTips, guideSafety } = await import(pathToFileURL(resolve(root, "content/guide.ts")).href);
const require = createRequire(process.env.PLAYWRIGHT_FROM ? resolve(process.env.PLAYWRIGHT_FROM, "x.js") : import.meta.url);
const { chromium } = require("playwright-core");

const font = (p) => `data:font/woff2;base64,${readFileSync(resolve(root, p)).toString("base64")}`;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\[([^\]]+)\]/g, '<mark>[$1]</mark>');
const tones = ["#ffd9cf", "#ffe9c4", "#d3f8f1"];

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Display;src:url(${font("src/app/fonts/bricolage.woff2")});font-weight:200 800}
@font-face{font-family:Body;src:url(${font("node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2")});font-weight:100 900}
@page{size:A4;margin:0}
*{box-sizing:border-box}
body{margin:0;font-family:Body,sans-serif;color:#1c1917;background:#fbf8f3;font-size:13pt;line-height:1.5}
.page{width:210mm;height:297mm;padding:18mm 17mm;position:relative;page-break-after:always;overflow:hidden}
h1,h2,h3{font-family:Display,sans-serif;letter-spacing:-.02em;margin:0}
.cover{background:#ffe9c4;display:flex;flex-direction:column}
.cover h1{font-size:46pt;line-height:1;margin-top:28mm;font-weight:800}
.hl{background:linear-gradient(transparent 55%,#ffb547 55%)}
.chip{align-self:flex-start;display:inline-block;border:2px solid #1c1917;border-radius:99px;padding:3px 12px;font-weight:700;font-size:10pt;background:#fff}
.lead{font-size:14pt;max-width:140mm;margin-top:8mm;color:#57534e}
.brand{font-family:Display;font-weight:800;font-size:16pt;margin-top:auto}
.brand b{color:#c43d1b}
.card{border:2px solid #1c1917;border-radius:18px;background:#fff;box-shadow:5px 5px 0 #1c1917;padding:7mm 8mm;margin-bottom:9mm;break-inside:avoid}
.num{display:inline-grid;place-items:center;width:11mm;height:11mm;font-size:15pt;border:2px solid #1c1917;border-radius:50%;font-family:Display;font-weight:800;margin-right:3mm}
.card h3{display:flex;align-items:center;font-size:19pt}
.use{color:#57534e;font-size:11.5pt;margin:3mm 0 4mm}
.prompt{border:2px dashed #1c1917;border-radius:12px;padding:5mm 5.5mm;font-size:13pt;line-height:1.55}
mark{background:#ffe9c4;border-radius:3px;padding:0 2px}
.foot{position:absolute;bottom:10mm;left:17mm;right:17mm;display:flex;justify-content:space-between;font-size:9pt;color:#57534e}
ul{padding-left:5mm} li{margin:2mm 0}
</style></head><body>
<section class="page cover">
  <span class="chip">Free guide · ${guide.pages}</span>
  <h1>10 AI prompts that can save you <span class="hl">an hour</span> a week</h1>
  <p class="lead">Copy, paste, fill in the [brackets]. Works with ChatGPT, Claude or Gemini. Start with the one that matches your busiest task this week.</p>
  <p class="brand">stepUp<b>with</b>AI</p>
  <p style="color:#57534e;font-size:10pt">stepupwithai.com · enquiry@stepupwithai.com</p>
</section>
${[0, 3, 6, 9].map((start, pi) => `<section class="page">
  ${guidePrompts.slice(start, start + 3).map((p, i) => `<div class="card"><h3><span class="num" style="background:${tones[(start + i) % 3]}">${start + i + 1}</span>${esc(p.title)}</h3><p class="use">When: ${esc(p.use)}</p><div class="prompt">${esc(p.prompt)}</div></div>`).join("")}
  ${pi === 3 ? `<div class="card" style="background:#d3f8f1"><h3>5 habits for better answers</h3><ul>${guideTips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>
  <div class="card" style="background:#ffd9cf"><h3>Stay safe</h3><p style="margin:2mm 0 0">${esc(guideSafety)}</p></div>
  <div class="card" style="background:#ffe9c4"><h3>Want to go further?</h3><p style="margin:2mm 0 0">Join the free 2-hour AI Bootcamp, or the 6-month live AI Master Class, at stepupwithai.com.</p></div>` : ""}
  <div class="foot"><span>stepUpwithAI · ${esc(guide.title)}</span><span>${pi + 2}</span></div>
</section>`).join("")}
</body></html>`;

mkdirSync(resolve(root, "public/guides"), { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.setContent(html, { waitUntil: "load" });
await page.pdf({ path: resolve(root, "public/guides/10-ai-prompts.pdf"), format: "A4", printBackground: true });
await browser.close();
console.log("wrote public/guides/10-ai-prompts.pdf");
