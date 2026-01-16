import { chromium, firefox, test, webkit } from "@playwright/test";

// test.only("browser controls", async () => {
//   let browser = await firefox.launch();
//   let context = await browser.newContext();
//   let page = await context.newPage();
//   await page.goto("https://www.google.com");
// });

test("controls", async ({ browser }) => {
  let context = await browser.newContext();
  let page = await context.newPage();
  console.log(await context.cookies());
  await page.goto("https://www.amazon.in");
  console.log(await context.cookies());
  //   console.log(page.viewportSize());
  //   await page.setViewportSize({ height: 500, width: 600 });
  //   let size = page.viewportSize();
  //   console.log(size);
  //   console.log(await page.title());
  //   console.log(page.url());
});

test("control-1", async () => {
  let browser = await webkit.launch();
  let context = await browser.newContext();
  let page = await context.newPage();
  await page.goto("https://www.flipkart.com/");
});

test.only("screensort", async ({ page }) => {
  await page.goto("https://www.flipkart.com/");
  //   await page.screenshot({ path: "screensort/ss.png" });
  let time = new Date().getTime();
  await page.screenshot({ path: `screensort/ss-${time}.png` });
});
