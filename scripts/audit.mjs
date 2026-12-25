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
            const mono = el.matches("h2 span,.tags li,.eyebrow,.experience-dates");
            const family = el.matches("h1 em") ? "Newsreader" : mono ? "IBM Plex Mono" : "IBM Plex Sans";
            if (el.matches(".project h3") && (style.fontWeight !== "600" || style.fontStyle !== "normal" ||
                style.textTransform !== "none" || Math.abs(parseFloat(style.letterSpacing) / px + 0.02) > 0.001))
              issues.push([el.textContent,style.fontWeight,style.letterSpacing]);
            if (!style.fontFamily.includes(family) || Number(style.fontWeight) > 600)
              issues.push([el.tagName,style.fontFamily,style.fontWeight]);
            if (mono && (parseFloat(style.letterSpacing) < px * 0.02 - 0.001 ||
                !style.fontVariantNumeric.includes("tabular-nums"))) issues.push(el.outerHTML);
            if (el.matches("h1 em") && (style.fontStyle !== "italic" || style.fontWeight !== "400" ||
                style.fontOpticalSizing !== "auto")) issues.push("Hero type");
          }
          if (rest && el.matches("h2,h2 span,.project h3,.positioning")) {
            const color = el.matches("h2,h2 span") ? "rgb(244, 241, 235)" : "rgb(212, 155, 114)";
            if (style.color !== color) issues.push([el.textContent,style.color]);
          }
        }
        return {minimum,issues};
      }, resting);
      assert.deepEqual(result.issues, []);
      assert.ok(result.minimum >= 13 && Number.isFinite(result.minimum));
      if (resting) console.log("Minimum text size", result.minimum);
    };
    await checkTypography(true);
    const loaded = await page.evaluate(() => [...document.fonts].filter(f => f.status === "loaded").map(f => f.family));
    for (const name of ["IBM Plex Mono","IBM Plex Sans","Newsreader"]) {
      assert.ok(loaded.some(f => f.includes(name) && !f.includes("Fallback")), name);
    }
    assert.equal(await page.locator("body").evaluate(el => getComputedStyle(el).backgroundColor), "rgb(14, 15, 17)");
    assert.ok(await page.locator(".wordmark .saturn-mark").isVisible());
    assert.deepEqual(await page.locator("main h2").allTextContents(), [
      "01 — Selected Work","02 — Web & Interactive Builds","03 — About","04 — Experience","05 — Get in touch"
    ]);
    const slabs = page.locator(".hero .tile, .project, .background-grid section, .contact");
    assert.equal(await slabs.count(), 13);
    assert.ok(await slabs.evaluateAll(nodes => nodes.every(el => {
      const style = getComputedStyle(el);
      const radius = parseFloat(style.borderRadius);
      return radius >= 18 && radius <= 22 && style.borderWidth === "1px" &&
        style.backgroundImage.includes("rgb(25, 27, 30)") && style.backgroundImage.includes("rgb(19, 20, 23)") &&
        style.boxShadow.includes("0px 4px 0px") && style.boxShadow.includes("0px 14px 32px");
    })));
    assert.equal(await page.locator(".secondary-project svg.media-content:visible").count(), 3);
    assert.ok(await page.locator(".secondary-project svg.media-content *").evaluateAll(nodes =>
      nodes.every(el => ["stroke","fill"].every(key => {
        const value = getComputedStyle(el)[key];
        if (!value.startsWith("rgb")) return true;
        const channels = value.match(/[0-9]+/g).map(Number);
        return Math.max(...channels) - Math.min(...channels) <= 14;
      }))));
    assert.equal(await page.locator("h1 em").textContent(), "Amarbat");
    assert.deepEqual(await page.locator(".project h3").allTextContents(), [
      "StageCraft", "Trials of Tempo Mobile", "Castward", "Checkers2088", "Trade Ops",
      "Digital Letter Website", "ST Detailing", "TETHYN",
    ]);
    const outsideWeb = await page.locator(".site-shell").evaluate(shell => {
      const copy = shell.cloneNode(true);
      copy.querySelector("#web-builds").remove();
      return copy.outerHTML;
    });
    assert.doesNotMatch(outsideWeb, /tethyn/i);
    assert.equal(await page.locator('#web-builds .tethyn a[href="https://tethynmusic.com/"]').count(), 1);
    const keyStyles = await page.locator(".button:visible,.text-link:visible,summary:visible,.clip-toggle:visible > span").evaluateAll(keys =>
      keys.map(key => {
        const style = getComputedStyle(key);
        return {
          primary: key.matches(".primary"), gradient: style.backgroundImage,
          lip: style.borderBottom, rim: style.borderTop, shadow: style.boxShadow,
        };
      }));
    assert.equal(keyStyles.filter(key => key.primary).length, 1);
    for (const key of keyStyles) {
      assert.equal(key.gradient, key.primary
        ? "linear-gradient(rgb(227, 173, 132) 0%, rgb(198, 135, 89) 100%)"
        : "linear-gradient(rgb(42, 45, 51) 0%, rgb(27, 29, 34) 100%)");
      assert.equal(key.lip, key.primary ? "4px solid rgb(110, 65, 33)" : "4px solid rgb(6, 7, 8)");
      assert.equal(key.rim, key.primary ? "1px solid rgb(138, 86, 50)" : "1px solid rgba(255, 255, 255, 0.14)");
      assert.match(key.shadow, /0px 1px 0px 0px inset/);
      assert.match(key.shadow, key.primary ? /0px 6px 14px/ : /0px 6px 12px/);
    }
    console.log("Raised controls", keyStyles.length);
    assert.ok(await page.locator("#contact").evaluate(el => {
      const size = selector => parseFloat(getComputedStyle(el.querySelector(selector)).fontSize);
      const actions = el.querySelectorAll("a");
      return actions.length === 3 && size("h2") > size(".contact-email") &&
        [...actions].every(a => a.innerText.trim() && a.querySelector('svg:first-child[aria-hidden="true"]'));
    }));
    const matte = page.locator(".stagecraft img, .jipuk img");
    assert.deepEqual(await matte.evaluateAll(images => images.map(img => getComputedStyle(img).filter)),
      Array(2).fill("brightness(0.92) contrast(1.02)"));
    const copy = await page.locator("body").innerText();
    assert.doesNotMatch(await page.content(), /stub|KFC|Nokia|earlier roles|event usher|warehouse operations/i);
    const web = page.locator("#projects + #web-builds");
    assert.ok(await page.getByRole("heading", {name:"01 — Selected Work", exact:true}).isVisible());
    assert.ok(await web.getByRole("heading", {name:"02 — Web & Interactive Builds", exact:true}).isVisible());
    assert.deepEqual(await web.locator("article h3").allTextContents(), ["Digital Letter Website","ST Detailing","TETHYN"]);
    assert.deepEqual(await web.locator("a").evaluateAll(links => links.map(link => link.href)), [
      "https://jipuk.pages.dev/", "https://github.com/saturn-amarbat/Digital-Letter-Website",
      "https://stchicagolanddetailing.com/", "https://github.com/saturn-amarbat/St-detailing-website",
      "https://tethynmusic.com/",
    ]);
    assert.ok(await web.evaluate(el => el.getBoundingClientRect().top >= el.previousElementSibling.getBoundingClientRect().bottom - 0.01));
    assert.equal(await page.locator("article .media-viewport > .media-content:visible").count(), 8);
    const source = await page.evaluate(async () => {
      const img = new Image();
      img.src = "/media/saturn.webp";
      await img.decode();
      return [img.naturalWidth,img.naturalHeight];
    });
    assert.deepEqual(source,[2048,2048]);
    assert.doesNotMatch(copy, /stub|KFC|earlier roles|event usher|warehouse operations|SparkHacks 2026 team prototype/i);
    assert.match(await cards.first().textContent(), /atomic reservation/i);
    const projectLinks = page.locator("article a");
    assert.ok(await projectLinks.evaluateAll(links => links.every(a =>
      a.target === "_blank" && a.relList.contains("noopener") && a.relList.contains("noreferrer"))));
    const demo = cards.first().getByRole("link", {name: /StageCraft: Open website/});
    assert.ok(await demo.isVisible());
    assert.equal(await demo.getAttribute("href"), "https://spark-hacks-26-project-stage-craft.vercel.app/");
    assert.ok(await cards.first().getByRole("link",{name:/GitHub/}).isVisible());
    assert.equal(await cards.nth(2).locator(".contribution").innerText(),
      "I led a four-person team, wrote about 80% of the core JavaScript, and ran three rounds of user studies.");
    if (phase >= 2) {
      assert.doesNotMatch(copy, /Nokia|Game Boy|Nintendo DS|\bWii\b|product direction|AI-assisted engineering workflows|ART151|future goal|in test mode/i);
      for (const line of ["Software Engineer","TypeScript, Next.js, Python, Java, C++","BS CS May 2027 · Seeking 2027 New-Grad SWE Roles"]) {
        const item = page.locator("#home").getByText(line);
        const box = await item.boundingBox();
        assert.ok(await item.isVisible() && box.y >= 0 && box.y + box.height <= 800, line);
      }
      assert.equal(await page.locator("#about .about-copy").innerText(),
        "I got into computer science by wanting to know why software breaks under pressure, not just how to make a demo work. Depending on the problem, that pulls me into PostgreSQL concurrency, hybrid AI search, TCP servers, or mobile audio timing. I like owning a feature from the low-level constraints up to the interface people actually use, then testing it until real users stop tripping over it.");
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
        [...document.querySelectorAll("body *")].filter(el => el.getBoundingClientRect().right > innerWidth || el.getBoundingClientRect().left < 0)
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
      assert.equal(await page.locator("h1").evaluate(el => getComputedStyle(el).fontWeight), "600");
      const titles = await page.locator("h3").allTextContents();
      assert.equal(new Set(titles).size, titles.length);
      for (const heading of await page.locator("h3").all()) {
        assert.ok(await heading.isVisible() && (await heading.innerText()).trim());
      }
      for (const link of await page.locator('a[target="_blank"]').all()) {
        assert.match(await link.getAttribute("aria-label"), /.+ \(opens in a new tab\)$/);
        assert.ok(await link.locator("svg").evaluateAll(icons => icons.length && icons.every(icon => icon.ariaHidden === "true")));
      }
      async function checkControls() {
        await checkTypography();
        const small = await page.locator(":is(a,button,summary):visible").evaluateAll(nodes =>
          nodes.filter(el => {
            const {width,height} = el.getBoundingClientRect();
            return width < 44 || height < 44;
          }).map(el => [el.innerText,el.getBoundingClientRect().toJSON()]));
        assert.deepEqual(small, []);
      }
      await checkControls();
      // Reset visibility after measuring the first row, then time a fresh entry.
      await page.evaluate(() => scrollTo({top:0,behavior:"instant"}));
      await page.waitForTimeout(300);
      const frames = page.locator(".preview-frame");
      assert.equal(await frames.count(), 5);
      assert.deepEqual(await frames.locator("img").evaluateAll(imgs => imgs.map(i => i.getAttribute("src"))), [
        "/media/stagecraft-home.webp", "/media/tempo-menu.webp", "/media/jipuk.webp",
        "/media/st-detailing.webp", "/media/tethyn.webp",
      ]);
      if (mobile) {
        const sizes = await frames.evaluateAll(nodes => nodes.map(n => n.getBoundingClientRect().height));
        console.log("Inline heights", sizes);
        assert.ok(sizes.every(h => h > 100 && h <= height * 0.23));
      }
      for (const [i,frame] of (await frames.all()).entries()) {
        await page.mouse.move(0,0);
        await frame.evaluate(el => {
          el.scrollIntoView({block:"center",behavior:"instant"});
          const start = performance.now();
          el.querySelector("video").addEventListener("play", () => {
            el.dataset.startMs = String(performance.now() - start);
          }, {once:true});
        });
        assert.equal(await page.locator("dialog[open]").count(), 0);
        const clip = frame.locator(".inline-clip");
        const toggle = frame.locator(".clip-toggle");
        const waitPlaying = async () => page.waitForFunction(v => v.muted && !v.paused && v.currentTime > 0,
          await clip.elementHandle(), {timeout:4000});
        if (mobile) {
          if (i === 0) {
            await page.waitForTimeout(4500);
            assert.ok(await clip.evaluate(v => v.paused), "Early autoplay");
            await waitPlaying();
            const delay = Number(await frame.getAttribute("data-start-ms"));
            assert.ok(delay >= 4950 && delay < 6500, "Unexpected delay: " + delay);
            console.log("Delayed playback",width,delay);
            await toggle.tap();
          }
          await toggle.tap();
        } else {
          await toggle.hover();
        }
        await waitPlaying();
        if (mobile) {
          assert.ok(await page.locator(".site-header").evaluate(el => el.getBoundingClientRect().bottom <= 52));
          assert.equal(await page.locator("dialog[open]").count(), 0);
          assert.equal(await page.evaluate(() => document.fullscreenElement), null);
        }
        await checkEdges();
        if (mobile) {
          await page.evaluate(() => scrollTo({top:0,behavior:"instant"}));
        } else {
          await page.mouse.move(0,0);
        }
        await page.waitForFunction(v => v.paused,await clip.elementHandle(),{timeout:2000});
        await frame.locator(".enlarge").click();
        const dialog = frame.locator("dialog");
        await dialog.waitFor({state:"visible"});
        await page.waitForFunction(() => document.querySelector("dialog[open] video")?.currentTime > 0, null, {timeout:4000});
        await checkControls();
        await checkEdges();
        if (i === 1) await page.keyboard.press("Escape");
        else await dialog.getByRole("button",{name:"Close"}).click();
        await frame.locator("dialog[hidden]").waitFor({state:"attached"});
      }
      assert.ok(await frames.locator("img").evaluateAll(imgs => imgs.every(i => i.naturalWidth >= 1280 && i.naturalHeight >= 720)));
      // Capture navigations without sending traffic to third-party sites.
      await page.context().route("https://**/*", route => route.fulfill({body:"Demo",contentType:"text/plain"}));
      for (const link of await projectLinks.all()) {
        const href = await link.getAttribute("href");
        const popup = page.waitForEvent("popup",{timeout:4000});
        await link.click();
        const tab = await popup;
        await tab.waitForURL(href);
        assert.equal(await tab.evaluate(() => window.opener), null);
        await tab.close();
        assert.equal(page.url(),base + "/");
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
    // Use the brightest end of the card and key gradients when axe cannot sample them.
    const minimum = await page.evaluate(() => {
      function luminance(rgb) {
        const channels = rgb.map(n => n / 255).map(v =>
          v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
        return channels[0]*0.2126 + channels[1]*0.7152 + channels[2]*0.0722;
      }
      const channels = value => value.match(/[\d.]+/g).map(Number);
      const ratios = [...document.querySelectorAll(".site-shell *")].filter(el =>
        el.getClientRects().length && [...el.childNodes].some(node =>
          node.nodeType === Node.TEXT_NODE && node.textContent.trim())
      ).map(el => {
        let surface = el;
        while (surface.parentElement && getComputedStyle(surface).backgroundColor === "rgba(0, 0, 0, 0)") {
          surface = surface.parentElement;
        }
        let bg = channels(getComputedStyle(surface).backgroundColor);
        if (el.matches(".primary")) bg = [198,135,89];
        else if (el.closest(".clip-toggle span, .text-link, summary")) bg = [42,45,51];
        else if (el.closest(".project,.hero,.background-grid,.contact")) bg = [25,27,30];
        const fg = channels(getComputedStyle(el).color);
        const alpha = fg[3] ?? 1;
        const composite = bg.map((v,i) => v*(1-alpha) + fg[i]*alpha);
        const a = luminance(composite) + 0.05;
        const b = luminance(bg) + 0.05;
        return Math.max(a,b) / Math.min(a,b);
      });
      return Math.min(...ratios);
    });
    console.log("Minimum text contrast", minimum);
    assert.ok(Number.isFinite(minimum) && minimum >= 4.5);
    const first = cards.first();
    if (!mobile) {
      for (const image of await matte.all()) {
        await image.locator("..").hover();
        await page.waitForFunction(img => getComputedStyle(img).filter === "brightness(1) contrast(1)", await image.elementHandle());
      }
    }
    async function checkDepth(reduced) {
      const transformY = el => new DOMMatrix(getComputedStyle(el).transform).m42;
      for (const selector of [".forecast-wind", ".checker", ".candle"]) {
        const item = page.locator(selector).first();
        await page.locator(".secondary-project").filter({has: page.locator(selector)}).locator(".media-viewport").hover();
        await page.waitForTimeout(500);
        const moved = await item.evaluate(el => getComputedStyle(el).transform !== "none");
        assert.equal(moved, !reduced, selector);
      }
      for (const control of [
        page.locator(".primary"), page.locator(".hero-actions .text-link"), demo,
        first.locator(".secondary-link"), first.locator("summary"), first.locator(".clip-toggle"),
        first.locator(".enlarge"), page.locator(".contact-email"), page.locator("#contact a[aria-label^=GitHub]"),
      ]) {
        const key = await control.evaluateHandle(el => el.querySelector("span") || el);
        const slab = control.locator("xpath=ancestor::*[self::article or @id='contact' or contains(@class,'introduction')][1]");
        await page.mouse.move(0,0);
        await control.evaluate(el => el.scrollIntoView({block:"center",behavior:"instant"}));
        await control.hover();
        await page.waitForTimeout(320);
        assert.equal(await slab.evaluate(transformY), reduced ? 0 : -5);
        assert.equal(await key.evaluate(transformY), reduced ? 0 : -1);
        const primary = await key.evaluate(el => el.matches(".primary"));
        const hover = await key.evaluate(el => {
          const css = getComputedStyle(el);
          return [css.borderBottom, css.borderTopColor, css.backgroundImage];
        });
        assert.equal(hover[0], primary ? "4px solid rgb(110, 65, 33)" : "4px solid rgb(6, 7, 8)");
        if (primary) assert.match(hover[2], /rgb\(239, 186, 145\)/);
        else assert.equal(hover[1], "rgba(212, 155, 114, 0.55)");
        const before = await slab.boundingBox();
        await page.mouse.down();
        await page.waitForTimeout(100);
        assert.equal(await key.evaluate(transformY), reduced ? 0 : 3);
        assert.equal(await slab.evaluate(transformY), reduced ? 0 : -5);
        const press = await key.evaluate(el => {
          const css = getComputedStyle(el);
          return [css.borderBottomWidth, css.marginBottom, css.boxShadow];
        });
        assert.deepEqual(press.slice(0,2), ["1px","3px"]);
        assert.match(press[2], primary ? /0px 1px 2px 0px inset/ : /0px 2px 4px 0px inset/);
        assert.deepEqual(await slab.boundingBox(), before, "Press shifted the card");
        const hit = await control.boundingBox();
        assert.ok(hit.width >= 44 && hit.height >= 44);
        await page.mouse.move(0,0);
        await page.mouse.up();
        await key.dispose();
      }
    }
    if (!mobile) await checkDepth(false);
    await page.emulateMedia({reducedMotion:"reduce"});
    if (!mobile) await checkDepth(true);
    await page.mouse.move(0,0);
    for (const link of await page.locator("nav a").all()) {
      const href = await link.getAttribute("href");
      await link.click();
      await page.mouse.move(0,0);
      await page.waitForFunction(hash => document.querySelector("nav [aria-current]")?.hash === hash, href, {timeout:3000});
      const state = await page.evaluate(() => {
        const active = document.querySelector("nav [aria-current]");
        const bar = document.querySelector(".reading-progress");
        const css = getComputedStyle(bar);
        return {
          top: bar.getBoundingClientRect().top, height: css.height,
          progress: new DOMMatrix(css.transform).a,
          expected: scrollY / (document.documentElement.scrollHeight - innerHeight),
          color: css.backgroundColor, outline: css.boxShadow,
          text: getComputedStyle(active).color,
          heading: getComputedStyle(document.querySelector(active.hash + " h2")).color,
          inactive: [...document.querySelectorAll("nav a:not([aria-current])")].map(a => getComputedStyle(a).color),
        };
      });
      assert.equal(state.top,0);
      assert.equal(state.height,"2px");
      assert.equal(state.outline,"none");
      assert.ok(Math.abs(state.progress-state.expected) < 0.001);
      assert.equal(state.text,"rgb(212, 155, 114)");
      assert.equal(state.color,state.text);
      assert.equal(state.heading,"rgb(244, 241, 235)");
      assert.ok(state.inactive.every(color => color === "rgb(201, 175, 157)"));
      await checkEdges();
    }
    await first.locator(".media-viewport").hover();
    assert.equal(await first.locator(".media-content").evaluate(el => getComputedStyle(el).transform), "none");
    await page.waitForTimeout(mobile ? 5200 : 350);
    assert.ok(await first.locator(".inline-clip").evaluate(v => v.paused), "Reduced motion must keep the poster still");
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
