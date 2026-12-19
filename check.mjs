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
      if (
        !(await p
          .locator(".experience")
          .getByText("Up to 10", { exact: true })
          .isVisible())
      )
        throw Error("Missing class size");
      if ((await p.locator(".experience dd").allTextContents()).join() !== "16 years,7 years,Up to 10")
        throw Error("Incorrect founder statistics");
      if (await p.locator('[href*=".pdf"], iframe[src*=".pdf"]').count())
        throw Error("Unexpected PDF link");
      if (!(await p.locator("#about-us").getByText(/NISM Mutual Fund/).isVisible()) ||
          (await p.locator('.rating[aria-label="250+ five-star Google reviews"]').count()) !== 2)
        throw Error("Missing founder or review information");
      await p.locator(".mentor-portrait img").evaluate(async img => {
        img.scrollIntoView({behavior:"instant"});
        await img.decode();
      });
      await p.locator("#about-us").screenshot({path: "/tmp/lt-founder-" + width + ".jpg", style: "header { visibility: hidden } .mentor { opacity: 1 !important; transform: none !important }"});
      const cards = p.locator(".course-card");
      const directory = p.locator(".course-directory button");
      const names = await directory.allTextContents();
      if (names.length !== 10 || (await cards.count()))
        throw Error("Expected names only");
      await p
        .locator(".course-directory")
        .screenshot({
          path: "/tmp/lt-directory-" + width + ".png",
          style: "header {visibility:hidden}",
        });

      for (const select of await p.locator('select[name="course"]').all()) {
        const options = await select.locator("option").allTextContents();
        if (options.slice(1).join() !== names.join())
          throw Error("Inquiry course list");
      }
      for (const [index, count] of [10, 4, 7, 5, 5, 5, 8, 5, 5, 3].entries()) {
        await directory.nth(index).click();
        const card = p.locator("#card-" + index);
        if (
          !(await card.evaluate((el) => el === document.activeElement)) ||
          (await card.locator(".title").textContent()) !== names[index]
        )
          throw Error("Course link");
        const toggle = card.locator(".topics-toggle");
        await toggle.click();
        if (
          (await card.locator("li:visible").count()) !== count ||
          (await cards.locator("ul:visible").count()) !== 1
        )
          throw Error("Incorrect course topics");
        await p.locator(".filters button").first().click();
      }
      if (
        (await p.locator(".inclusions li:visible").count()) !== 10 ||
        !(await p.locator(".partners").getByText("Geojit Financial and JM Financial").isVisible()) ||
        !(await p.locator(".partners").getByText("Prudent.com and Nivesh.com").isVisible()) ||
        !(await p.getByText(/Nigdi/).isVisible())
      )
        throw Error("Missing benefits, partner or branch details");
      const directions = await p
        .locator('#contact-us a[href*="google.com/maps"]')
        .getAttribute("href");
      if (!decodeURIComponent(directions).includes("Vision One Mall"))
        throw Error("Incorrect head office directions");
      await p.locator("header .btn").click();
      await p.locator("dialog input").fill("Test");
      await p.locator("dialog .btn").click();
      if (
        !(await p.evaluate(() => window.testURL)).includes("wa.me/917040740711")
      )
        throw Error("inquiry");
      await p.keyboard.press("Escape");
      await p.locator(".filters button").nth(2).click();
      await p
        .locator(".course-list")
        .screenshot({ path: "/tmp/course-examples-" + width + ".png" });
      await p.locator("article .topics-toggle").first().click();
      await p.locator("article .link").first().click();
      if (
        (await p.locator("dialog select[name=course]").inputValue()) !==
        "Technical Analysis"
      )
        throw Error("Course selection");
      await p.keyboard.press("Escape");
      for (const [keyword, expected] of [
        ["candlesticks", "Technical Analysis"],
        ["stop loss", "Stock Market Fundamentals"],
        ["option chains", "Options Trading"],
        ["balance sheets", "Fundamental Analysis"],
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
      if ((await cards.count()) || (await directory.count()) !== 10)
        throw Error("Reset");
      await p.locator(".filters button").nth(1).click();
      if (
        (await p.locator("article .title").allTextContents()).join() !==
        "Stock Market Fundamentals,Fundamental Analysis"
      )
        throw Error("Filter");
      if (width === 1440 || width === 390) {
        await p.locator('a[href="#academy-videos"]').click();
        const player = p.locator("#academy-videos video");
        if ((await player.count()) !== 1 || (await player.getAttribute("src")) !== "/academy/session-1.mp4")
          throw Error("Unexpected academy video");
        await player.evaluate(video => video.play());
        await p.waitForFunction(video => video.currentTime > 0.4,
          await player.elementHandle(), {timeout: 5000});
        if (!await player.evaluate(video => video.controls && !video.muted &&
          video.volume > 0 && video.webkitAudioDecodedByteCount > 0))
          throw Error("Academy video audio");
        await player.evaluate(video => video.pause());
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
