import { test } from "@playwright/test";

test.only("notifications", async ({ browser }) => {
  let context = await browser.newContext({
    permissions: ["notifications", "camera", "geolocation"],
  });
  let page = await context.newPage();
  await page.goto(`https://demoapps.qspiders.com/ui/browserNot?sublist=0`);
  await page.getByRole("button", { name: "Notification" }).click();
  let result = await page.evaluate(() => Notification.requestPermission());
  console.log(`permission : ${result}`);
  //~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
  //?   denied the permission
  context.clearPermissions();
  let result1 = await page.evaluate(() => Notification.requestPermission());
  console.log(`permission : ${result1}`); //! default
});
