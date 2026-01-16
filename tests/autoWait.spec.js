import { test } from "@playwright/test";

test.use({ actionTimeout: 6000 });

test("auto-wait", async ({ browser }) => {
  let context = await browser.newContext();
  let page = await context.newPage();
  //   page.setDefaultTimeout(5000);
  await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
  //   await page.locator("input#name").fill("student", { timeout: 2000 });
  //   await page.locator('//button[@type="submit" and text()="Register"]').click();
});

//! hard coded wait (static wait)

// test("second", async ({ page }) => {
//   await page.goto("https://www.amazon.in/");
//   await page.waitForTimeout(2000);
//   await page.locator("//button[@type='submit']").click();
//   await page.waitForTimeout(2000);
//   await page.locator('//input[@id="twotabsearchtextbox"]').fill("shoes");
//   await page.waitForTimeout(2000);
//   let allText = await page.locator('//div[@role="row"]').allTextContents();
//   console.log(allText);
// });

test.only("explicit waits", async ({ page }) => {
  await page.goto("https://www.amazon.in/");
  // await page
  //   .locator('//input[@id="twotabsearchtextbox"]')
  //   .waitFor({ timeout: 3000, state: "visible" });
  // await page.locator('//input[@id="twotabsearchtextbox"]').fill("shoes");
  // await page
  //   .locator('//div[@role="row"]', { hasText: " for woman" })
  //   .waitFor({ timeout: 5000 });
  // let allText = await page.locator('//div[@role="row"]').allTextContents();
  // console.log(allText);

  await page.waitForSelector('//input[@id="twotabsearchtextbox"]', {
    timeout: 2000,
    state: "visible",
  });
  await page
    .locator('//input[@id="twotabsearchtextbox"]')
    .fill("shoes", { timeout: 2000 });
  await page
    .locator('//div[@role="row"]', { hasText: " for woman" })
    .waitFor({ timeout: 2000, state: "visible" });
  let allText = await page.locator('//div[@role="row"]').allTextContents();
  console.log(allText);
});
