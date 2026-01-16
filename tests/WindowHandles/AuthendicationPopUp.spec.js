import { test } from "@playwright/test";

test.only("authentication", async ({ browser }) => {
  let context = await browser.newContext({
    httpCredentials: {
      username: "admin",
      password: "admin",
    },
  });
  let page = await context.newPage();
  await page.goto(`https://demoapps.qspiders.com/ui/auth?sublist=0`);
  await page.locator(`//a[@id="AuthLink"]`).click();
  await page.waitForTimeout(4000);
});
