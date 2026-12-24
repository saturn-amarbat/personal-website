import assert from "node:assert/strict";
import { fork } from "node:child_process";
import axe from "axe-core";
import { chromium } from "playwright";

const phase = Number(process.argv[2] || 3);
const base = "http://127.0.0.1:31881";
const server = fork("node_modules/next/dist/bin/next", ["start", "-H", "127.0.0.1", "-p", "31881"]);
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
    await page.evaluate(() => document.fonts.ready);
    const checkTypography = async (resting = false) => {
      const result = await page.evaluate(rest => {
        const issues = [];
        let minimum = Infinity;
        for (const el of document.querySelectorAll("body *")) {
          if (!el.getClientRects().length || !el.checkVisibility()) continue;
          const style = getComputedStyle(el);
          const text = [...el.childNodes].some(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
          if (text) {
            const px = parseFloat(style.fontSize);
            minimum = Math.min(minimum, px);
            if (px < 13 || (el.matches(".project-summary,.contribution,.engineering-notes li,.responsibilities li,#about p") && px < 15))
              issues.push([el.outerHTML.slice(0,80),px]);
            if (!el.matches("h1 em") && !/geist/i.test(style.fontFamily)) issues.push([el.tagName,style.fontFamily]);
          }
          if (rest) {
            const colors = el instanceof SVGElement ? [style.stroke,style.fill] : [style.color];
            for (const color of colors) {
              if (!color.startsWith("rgb")) continue;
              const [r,g,b] = color.match(/[0-9]+/g).map(Number);
              if (b > r + 3 || g > r + 3 || r - b > 14) issues.push([el.tagName,color]);
            }
          }
        }
        return {minimum,issues};
      }, resting);
      assert.deepEqual(result.issues, []);
      assert.ok(result.minimum >= 13 && Number.isFinite(result.minimum));
      if (resting) console.log("Minimum text size", result.minimum);
    };
    await checkTypography(true);
    assert.ok(await page.evaluate(() => [...document.fonts].some(f => /geist/i.test(f.family) && f.status === "loaded")));
    for (const selector of ["h1","h1 em","h2","h3",".contact-email"]) {
      assert.ok(await page.locator(selector).evaluateAll(nodes => nodes.length && nodes.every(el =>
        getComputedStyle(el).color === "rgb(244, 241, 235)")), selector);
    }
    const matte = page.locator(".stagecraft img, .jipuk img");
    assert.deepEqual(await matte.evaluateAll(images => images.map(img => getComputedStyle(img).filter)),
      Array(2).fill("brightness(0.92) contrast(1.02)"));
    const copy = await page.locator("body").innerText();
    assert.doesNotMatch(await page.content(), /tethyn|stub|KFC|Nokia|earlier roles|event usher|warehouse operations/i);
    const web = page.locator("#projects + #web-builds");
    assert.ok(await page.getByRole("heading", {name:"Selected Work", exact:true}).isVisible());
    assert.ok(await web.getByRole("heading", {name:"Web & Interactive Builds", exact:true}).isVisible());
    assert.deepEqual(await web.locator("article h3").allTextContents(), ["Digital Letter Website","ST Detailing"]);
    assert.deepEqual(await web.locator("a").evaluateAll(links => links.map(link => link.href)), [
      "https://jipuk.pages.dev/", "https://github.com/saturn-amarbat/Digital-Letter-Website",
      "https://stchicagolanddetailing.com/", "https://github.com/saturn-amarbat/St-detailing-website",
    ]);
    assert.ok(await web.evaluate(el => el.getBoundingClientRect().top > el.previousElementSibling.getBoundingClientRect().bottom));
    assert.equal(await page.locator("article .media-viewport > .media-content:visible").count(), 7);
    const source = await page.evaluate(async () => {
      const img = new Image();
      img.src = "/media/saturn.webp";
      await img.decode();
      return [img.naturalWidth,img.naturalHeight];
    });
    assert.deepEqual(source,[2048,2048]);
    assert.doesNotMatch(copy, /tethyn|electronic music alias|stub|KFC|earlier roles|event usher|warehouse operations|SparkHacks 2026 team prototype/i);
    assert.match(await cards.first().textContent(), /atomic reservation/i);
    const demo = cards.first().getByRole("link", {name: /Live demo/});
    assert.ok(await demo.isVisible());
    assert.equal(await demo.getAttribute("href"), "https://spark-hacks-26-project-stage-craft.vercel.app/");
    assert.match(await cards.nth(2).locator(".contribution").innerText(), /led a four-person team.*about 80% of the core JavaScript.*three rounds of user studies/);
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
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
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
        await checkTypography();
        const small = await page.locator(":is(header,#projects,#web-builds) :is(a,button,summary):visible").evaluateAll(nodes =>
          nodes.filter(el => {
            const {width,height} = el.getBoundingClientRect();
            return width < 44 || height < 44;
          }).map(el => [el.innerText,el.getBoundingClientRect().toJSON()]));
        assert.deepEqual(small, []);
      }
      await checkControls();
      const dialog = cards.locator("dialog");
      await page.getByRole("button", {name:"Enlarge gameplay preview"}).click();
      await dialog.waitFor({state:"visible"});
      await checkControls();
      await checkEdges();
      await page.keyboard.press("Escape");
      await dialog.waitFor({state:"hidden"});
      await page.waitForFunction(() => !document.querySelector("dialog:not([hidden])"));
      for (const article of await web.locator("article").all()) {
        await article.getByRole("button", {name:/Preview/}).click();
        const player = article.locator("dialog video");
        await player.waitFor({state:"visible"});
        await player.evaluate(video => video.play());
        await page.waitForFunction(() => document.querySelector("dialog[open] video")?.currentTime > 0);
        await checkControls();
        await checkEdges();
        await article.getByRole("button", {name:"Close"}).click();
        await article.locator("dialog[hidden]").waitFor({state:"attached"});
      }
      for (const summary of await cards.locator("summary").all()) {
        await summary.click();
        await checkEdges();
      }
      await checkControls();
    }
    for (const img of await page.locator("img:visible").all()) {
      assert.ok(await img.evaluate(async el => {
        await el.decode();
        return el.complete && el.naturalWidth > 0;
      }));
    }
    await page.addScriptTag({content: axe.source});
    const contrast = await page.evaluate(async () => {
      const report = await window.axe.run({runOnly:["color-contrast"]});
      return report.violations.flatMap(rule => rule.nodes.map(node => [node.target, node.failureSummary]));
    });
    assert.deepEqual(contrast, []);
    // Use an upper bound for the brightest hero dot and notes surface
    // where axe cannot determine the background behind each glyph.
    const minimum = await page.evaluate(() => {
      function luminance(rgb) {
        const channels = rgb.map(n => n / 255).map(v =>
          v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
        return channels[0]*0.2126 + channels[1]*0.7152 + channels[2]*0.0722;
      }
      const rgb = value => value.match(/[0-9]+/g).slice(0,3).map(Number);
      const ratios = [...document.querySelectorAll(".site-shell *")].filter(el =>
        el.getClientRects().length && [...el.childNodes].some(node =>
          node.nodeType === Node.TEXT_NODE && node.textContent.trim())
      ).map(el => {
        const style = getComputedStyle(el);
        const bg = el.matches(".primary,.skip-link") ? rgb(style.backgroundColor) : [39,39,39];
        const a = luminance(rgb(style.color)) + 0.05;
        const b = luminance(bg) + 0.05;
        return Math.max(a,b) / Math.min(a,b);
      });
      return Math.min(...ratios);
    });
    console.log("Minimum bounded contrast", minimum);
    assert.ok(Number.isFinite(minimum) && minimum >= 4.5);
    const first = cards.first();
    if (!mobile) {
      for (const image of await matte.all()) {
        await image.hover();
        await page.waitForFunction(img => getComputedStyle(img).filter === "brightness(1) contrast(1)", await image.elementHandle());
      }
      const frame = first.locator(".media-viewport");
      await frame.hover();
      await page.waitForTimeout(500);
      const scale = await frame.locator("img").evaluate(el => new DOMMatrix(getComputedStyle(el).transform).a);
      assert.ok(Math.abs(scale - 1.02) < 0.001);
    }
    await first.hover();
    const sheen = () => first.evaluate(el => !!el.style.getPropertyValue("--mx") && !!el.style.getPropertyValue("--my"));
    assert.equal(await sheen(), !mobile);
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.waitForFunction(() => !document.querySelector(".project").style.getPropertyValue("--mx"));
    await first.locator(".media-viewport").hover();
    assert.equal(await first.locator(".media-content").evaluate(el => getComputedStyle(el).transform), "none");
    assert.equal(await sheen(), false);
    assert.equal(await page.evaluate(() => document.getAnimations().filter(a => a.playState === "running").length), 0);
    await checkEdges();
    await page.waitForLoadState("networkidle");
    assert.deepEqual(errors, []);
    console.log("Passed", width, height);
    await page.close();
  }
} finally {
  await browser?.close();
  server.kill();
}
