// Render the academy's original video stills and classroom portrait as 9:16 covers.
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import { pathToFileURL } from "node:url";
const root = pathToFileURL(process.cwd() + "/").href;
const lessons = [
  ["DfWKs-qTJyz", "Sensex", "Chart walkthrough", 230, -94, -627],
  ["DfkZ47zRGS0", "Bitcoin", "Price action", 144, -25, -306],
  ["DfpJdzpRLdF", "Gold", "Support levels", 146, -44, -207],
];
await mkdir("public/covers", { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1080, height: 1920 },
  });
  await page.goto(root + "index.html");
  for (const [i, [id, topic, title, width, x, y]] of lessons.entries()) {
    await page.setContent(`<!doctype html><html><head><base href="${root}"><style>
@font-face{font-family:DM;src:url(node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-standard-normal.woff2);font-weight:100 1000}
*{box-sizing:border-box}
body{margin:0;background:#08251c;color:white;font:400 46px DM}
main{height:1920px;width:1080px;position:relative;overflow:hidden}
.photo{position:absolute;width:${width}%;left:${x}%;top:${(y / 450) * 1080}px}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,#051d18ef,#062419a1 12%,#08241b0d 29%,#08241b00 41%,#09271fd9 58%,#09271f 65%,#041a14)}
header,footer{display:flex;align-items:center;gap:26px;position:absolute;left:80px}
header{top:94px;font-size:33px;font-weight:550;letter-spacing:3px;line-height:1.2;text-transform:uppercase}
header img{width:138px;padding:9px;background:white;border-radius:12px}
section{position:absolute;left:80px;top:1080px}
.label{display:flex;align-items:center;gap:22px;text-transform:uppercase;letter-spacing:6px;color:#a9efc3;font-size:32px;font-weight:500}
.label:before{content:'';width:64px;height:3px;background:currentColor}
h1{margin:36px 0 18px;font-size:178px;line-height:1;letter-spacing:-2px;font-weight:430}
p{margin:0;font-size:78px;font-weight:360;line-height:1.16;letter-spacing:0px;color:#e5f3ea}
footer{top:1586px;font-size:51px;letter-spacing:-.6px}
.portrait{width:128px;height:128px;overflow:hidden;border-radius:50%;border:3px solid #ffffff80}
.portrait img{width:268%;margin:-7% 0 0 -119%}
</style></head><body><main>
<img class="photo" src="public/reels/${id}.jpg"><div class="shade"></div>
<header><img src="public/lt-academy.png">LT Share Market<br>Academy</header>
<section><div class="label">Chart lessons &nbsp; / &nbsp; 0${i + 1}</div><h1>${topic}</h1><p>${title}</p></section>
<footer><div class="portrait"><img src="public/lalit-thakur-classroom.jpg"></div>Lalit Thakur</footer>
</main></body></html>`);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map((img) => img.decode()));
      if (!document.fonts.check("400 46px DM")) throw Error("Missing font");
    });
    await page.screenshot({
      path: "public/covers/" + topic.toLowerCase() + ".jpg",
      quality: 95,
    });
  }
} finally {
  await browser.close();
}
