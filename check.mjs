import { chromium } from "playwright";
import { preview } from "vite";
const server = await preview({ preview: { host: "127.0.0.1", port: 0 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  await Promise.all(
    [1440, 390, 1024, 320].map(async (width) => {
      const p = await browser.newPage({ viewport: { width, height: 940 } });
      p.setDefaultTimeout(4000);
      p.on("pageerror", console.error);
      await p.addInitScript(
        () => (window.open = (url) => (window.testURL = url)),
      );
      await p.goto(server.resolvedUrls.local[0]);
      await p.waitForTimeout(3000);
      if ((await p.evaluate(() => document.body.scrollWidth)) > width)
        throw Error("Horizontal overflow at " + width);
      await p.screenshot({ path: "/tmp/lt" + width + ".jpg" });
      if (await p.locator("#exit-price").count())
        throw Error("Unexpected calculator");
      const stats = p.locator(".experience");
      if (
        !(await stats
          .getByText("Annual profit", { exact: true })
          .isVisible()) ||
        !(await stats
          .getByText("Sample figures", { exact: true })
          .isVisible()) ||
        !(await stats.getByText("₹1,20,000").isVisible())
      )
        throw Error("Missing sample profit");
      await stats.scrollIntoViewIfNeeded();
      await p.waitForFunction(
        () =>
          Number(
            getComputedStyle(document.querySelector(".mentor")).opacity,
          ) === 1,
      );
      await stats.screenshot({ path: "/tmp/annual-demo-" + width + ".png" });
      await p.locator("header .btn").click();
      await p.locator("dialog input").fill("Test");
      await p.locator("dialog .btn").click();
      if (
        !(await p.evaluate(() => window.testURL)).includes("wa.me/917040740711")
      )
        throw Error("inquiry");
      await p.keyboard.press("Escape");
      await p
        .locator(".course-list")
        .screenshot({ path: "/tmp/course-examples-" + width + ".png" });
      await p.locator("article>button:first-child").nth(2).click();
      await p.locator("article .link").nth(2).click();
      if (
        (await p.locator("dialog select[name=course]").inputValue()) !==
        "Advanced Trading"
      )
        throw Error("Course selection");
      await p.keyboard.press("Escape");
      for (const [keyword, expected] of [
        ["candlesticks", "Technical Analysis"],
        ["stop loss", "Risk Management"],
        ["zzz", ""],
      ]) {
        await p.locator(".course-search input").fill(keyword);
        await p.locator(".course-search button").click();
        await p.locator(".results").waitFor();
        if (
          (await p.locator("article .title").allTextContents()).join() !==
          expected
        )
          throw Error(keyword);
      }
      await p.locator(".results button").click();
      if ((await p.locator("article").count()) !== 4) throw Error("Reset");
      await p.locator(".filters button").nth(1).click();
      if (
        (await p.locator("article .title").textContent()) !== "Beginner Course"
      )
        throw Error("Filter");
      if (width === 1440 || width === 390) {
        await p.locator("#reels").scrollIntoViewIfNeeded();
        for (const clip of await p.locator(".preview").all()) {
          if (width === 1440) await clip.hover();
          else await clip.dispatchEvent("click");
          await p.waitForFunction(
            (v) =>
              !v.paused &&
              v.muted &&
              v.currentTime > 0.25 &&
              getComputedStyle(v.nextElementSibling).opacity === "0",
            await clip.locator("video").elementHandle(),
          );
          if (width === 1440) await p.mouse.move(2, 2);
          else await clip.dispatchEvent("click");
          await p.waitForFunction(
            (v) =>
              v.paused &&
              v.nextElementSibling.naturalWidth === 1080 &&
              getComputedStyle(v.nextElementSibling).opacity === "1",
            await clip.locator("video").elementHandle(),
          );
        }
        if (width === 1440)
          await p.locator("#reels").screenshot({ path: "/tmp/lt-reels.jpg" });
      }
      console.log(width, "passed");
    }),
  );
} finally {
  await browser.close();
  await server.close();
}
