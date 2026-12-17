import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const server = await preview({ preview: { host: "127.0.0.1", port: 0 } });
const browser = await chromium.launch({ channel: "chrome" });
const sizes = [
  [320, 568],
  [360, 800],
  [375, 667],
  [390, 844],
  [430, 932],
  [568, 320],
  [667, 375],
  [740, 360],
  [768, 1024],
  [820, 1180],
  [844, 390],
  [932, 430],
  [1024, 768],
];
try {
  for (let i = 0; i < sizes.length; i += 4)
    await Promise.all(
      sizes.slice(i, i + 4).map(async ([width, height]) => {
        const p = await browser.newPage({
          isMobile: true,
          hasTouch: true,
          viewport: { width, height },
          reducedMotion: "reduce",
        });
        p.setDefaultTimeout(3000);
        await p.addInitScript(
          () => (window.open = (url) => (window.demoURL = url)),
        );
        await p.goto(server.resolvedUrls.local[0]);
        await p.evaluate(() => document.fonts.ready);
        const measure = () =>
          p.evaluate(() => [innerWidth, document.documentElement.scrollWidth]);
        const shot = async (name) =>
          p.screenshot({ path: "/tmp/lt-" + width + name + ".jpg" });
        const dims = await measure();
        if ([320, 768, 844].includes(width)) await shot("hero");
        if (width < 1024) await p.locator(".toggle").tap();
        assert.deepEqual(dims, [width, width]);
        const last = await p.locator("nav a").last().boundingBox();
        assert(last.y + last.height <= height, "navigation cutoff at " + width);
        if (width === 568) await shot("menu");
        await p.locator('nav a[href="#contact-us"]').tap();
        await p.waitForURL("**/#contact-us");
        assert(
          await p
            .locator("#contact-us h2")
            .evaluate(
              (h) =>
                h.getBoundingClientRect().top >=
                document.querySelector("header").offsetHeight - 1,
            ),
        );
        await p.locator("header .btn").tap();
        const modal = p.locator("dialog");
        assert(await modal.evaluate((d) => d.scrollWidth <= d.clientWidth));
        if ([320, 390, 844].includes(width)) await shot("dialog");
        await modal.locator("input").fill("Mobile check");
        await modal.locator(".btn").tap();
        assert(
          (await p.evaluate(() => window.demoURL)).startsWith("https://wa.me/"),
        );
        await modal.locator("button[aria-label=Close]").tap();
        if (width < 1024) await p.locator(".toggle").tap();
        await p.locator('nav a[href="#our-courses"]').tap();
        await p.locator(".filters button").nth(2).tap();
        await p.locator("article .topics-toggle").first().tap();
        await p.locator("article .link").first().tap();
        assert.equal(
          await modal.locator("select[name=course]").inputValue(),
          "Technical Analysis",
        );
        await modal.locator("button[aria-label=Close]").tap();
        if (width === 390 || width === 844) {
          for (const clip of await p.locator(".preview").all()) {
            await clip.tap();
            await p.waitForFunction(
              (v) => v.muted && !v.paused && v.currentTime > 0.1,
              await clip.locator("video").elementHandle(),
            );
            await clip.tap();
            assert(await clip.locator("video").evaluate((v) => v.paused));
          }
        }
        assert.deepEqual(await measure(), [width, width]);
        console.log(width, height, "passed");
        await p.close();
      }),
    );
} finally {
  await browser.close();
  await server.close();
}
