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
    if (phase >= 2) {
      assert.doesNotMatch(copy, /Nokia|Game Boy|Nintendo DS|\bWii\b|product direction|AI-assisted engineering workflows|ART151|future goal|in test mode/i);
      for (const line of ["Software Engineer","TypeScript, Next.js, Python, Java, C++","BS CS May 2027 · Seeking 2027 New-Grad SWE Roles"]) {
        const item = page.locator("#home").getByText(line);
        const box = await item.boundingBox();
        assert.ok(await item.isVisible() && box.y >= 0 && box.y + box.height <= 800, line);
      }
      assert.ok((await page.locator("#about").innerText()).split(/\s+/).length <= 60);
      assert.deepEqual((await cards.locator(".project-name h3").allTextContents()).slice(0,3),["StageCraft","Trials of Tempo Mobile","Castward"]);
      assert.doesNotMatch(await cards.nth(2).textContent(), /react/i);
      assert.deepEqual(await cards.nth(2).locator(".tags li").allTextContents(), ["Vanilla JS","HTML5","CSS3","Open-Meteo API","NWS API","Playwright"]);
      for (const card of await cards.all()) {
        for (const selector of [".tags li",".contribution",".decisions li"]) {
          assert.ok(await card.locator(selector).first().isVisible(), selector);
        }
      }
    }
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
    if (phase >= 3) {
      assert.equal(await page.locator("h1").evaluate(el => getComputedStyle(el).fontWeight), "700");
      const titles = await page.locator("h3").allTextContents();
      assert.equal(new Set(titles).size, titles.length);
      for (const heading of await page.locator("h3").all()) {
        assert.ok(await heading.isVisible() && (await heading.innerText()).trim());
      }
      for (const link of await page.locator('a[target="_blank"]').all()) {
        assert.match(await link.getAttribute("aria-label"), /.+ \(opens in a new tab\)$/);
        assert.equal(await link.locator("svg").getAttribute("aria-hidden"), "true");
      }
      async function checkControls() {
        if (!mobile) return;
        const small = await page.locator(":is(header,#projects) :is(a,button,summary):visible").evaluateAll(nodes =>
          nodes.filter(el => {
            const {width,height} = el.getBoundingClientRect();
            return width < 44 || height < 44;
          }).map(el => [el.innerText,el.getBoundingClientRect().toJSON()]));
        assert.deepEqual(small, []);
      }
      await checkControls();
      const dialog = page.locator("dialog");
      await page.getByRole("button", {name:"Enlarge gameplay preview"}).click();
      await dialog.waitFor({state:"visible"});
      await checkControls();
      await checkEdges();
      await page.keyboard.press("Escape");
      await dialog.waitFor({state:"hidden"});
      await page.waitForFunction(() => !document.querySelector("dialog:not([hidden])"));
      for (const summary of await cards.locator("summary").all()) {
        await summary.click();
        await checkEdges();
      }
      await checkControls();
    }
    await page.waitForLoadState("networkidle");
    assert.deepEqual(errors, []);
    console.log("Passed", width, height);
    await page.close();
  }
} finally {
  await browser?.close();
  server.kill();
}
