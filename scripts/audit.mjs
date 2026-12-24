import assert from "node:assert/strict";
import { fork } from "node:child_process";
import { chromium } from "playwright";

const phase = Number(process.argv[2] || 3);
const base = "http://127.0.0.1:31879";
const server = fork("node_modules/next/dist/bin/next", ["start", "-H", "127.0.0.1", "-p", "31879"]);
let browser;
try {
  browser = await chromium.launch();
  for (let attempt = 0; attempt < 100; attempt++) {
    if (server.exitCode !== null) throw Error("Next failed to start");
    if (await fetch(base).then(r => r.ok).catch(() => false)) break;
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  for (const [width, height] of [[1280,937],[390,844],[375,667]]) {
    const mobile = width < 680;
    const page = await browser.newPage({
      viewport: {width, height}, deviceScaleFactor: mobile ? 2 : 1, hasTouch: mobile,
    });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
    page.on("requestfailed", r => errors.push(r.url() + " " + r.failure().errorText));
    page.on("response", r => { if (r.status() >= 400) errors.push(r.url() + " " + r.status()); });
    await page.goto(base, {waitUntil:"networkidle"});
    await page.locator(".portrait img").evaluate(img => img.decode());
    const portrait = await page.locator(".portrait img").evaluate(async img => {
      const decoded = new Image();
      decoded.src = img.currentSrc;
      await decoded.decode();
      return [img.naturalWidth, img.naturalHeight, decoded.width, getComputedStyle(img).objectFit];
    });
    console.log(width, "portrait", portrait);
    assert.ok(Math.min(...portrait.slice(0,2)) >= 1000 && portrait[2] >= (mobile ? 728 : 980));
    assert.equal(portrait[3], "cover");
    const cards = page.locator("#projects article");
    assert.equal(await cards.count(), 5);
    const copy = await page.locator("main").textContent();
    assert.doesNotMatch(copy, /tethyn|electronic music alias|stub|KFC|earlier roles|event usher|warehouse operations|digital letter|ST detailing|SparkHacks 2026 team prototype/i);
    assert.match(await cards.first().textContent(), /atomic reservation/i);
    const checkEdges = async () => {
      if (!mobile || phase < 3) return;
      assert.deepEqual(await page.evaluate(() =>
        [...document.querySelectorAll("body *")].filter(el => el.getBoundingClientRect().right > innerWidth)
          .map(el => el.outerHTML.slice(0,80))), []);
    };
    await checkEdges();
    await cards.first().evaluate(el => el.scrollIntoView({behavior:"instant"}));
    await page.waitForTimeout(1100);
    if (!mobile) {
      const heights = await cards.evaluateAll(nodes => nodes.slice(0,2).map(n => n.getBoundingClientRect().height));
      console.log("row", heights);
      assert.ok(Math.abs(heights[0]-heights[1]) <= 4);
    }
    await checkEdges();
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser?.close();
  server.kill();
}
