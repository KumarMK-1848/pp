import { test } from "@playwright/test";

test("navigation-wait", async ({ page }) => {
  await page.goto("https://www.amazon.in/");
  await page.click("//button[@type='submit']");
  await Promise.all([
    page.click('//a[@id="nav-cart"]'),
    page.waitForNavigation({
      waitUntil: "domcontentloaded",
      timeout: 5000,
    }),
  ]);
});

test("test-2", async ({ page }) => {
  await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
  await page.fill('//input[@id="name"]', "Kumar mk");
  await page.fill('//input[@id="email"]', "abc@gmail.com");
  await page.fill("#password", "1234567890");
  await page.click('//button[@type="submit"]');
  await page.waitForLoadState("load", { timeout: 5000 });
});

test("test-3", async ({ page }) => {
  await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");
  await page.fill(
    '//textarea[@id="writeArea"]',
    "I am downloading something bro !!!!"
  );
  let [eventObj] = await Promise.all([
    page.waitForEvent("download"),
    page.click('//button[@id="downloadButton"]'),
  ]);
  console.log(eventObj);
});

//! Custom wait :

test.only("test 3", async ({ page }) => {
  await page.goto("https://www.amazon.in/");
  await page.waitForFunction(() => {
    return document.readyState == "complete";
  });
  await page.locator(`//input[@id="twotabsearchtextbox"]`).fill("hp laptop");
  await page.waitForFunction(() => {
    let allValues = document.querySelectorAll(
      ".s-suggestion-ellipsis-direction"
    );
    return allValues.length > 0;
  });
  let allContents = await page
    .locator('//div[@class="s-suggestion s-suggestion-ellipsis-direction"]')
    .allTextContents();
  console.log(allContents);
});

