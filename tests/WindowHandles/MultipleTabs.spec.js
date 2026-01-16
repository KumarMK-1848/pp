import { expect, test } from "@playwright/test";

test.only("multipleTabs", async ({ browser }) => {
  let context = await browser.newContext();
  //   let page1 = await context.newPage();
  //   await page1.goto("https://www.flipkart.com/");
  //   let page2 = await context.newPage();
  //   await page2.goto(`https://www.redbus.in/`);
  //   await page2.waitForTimeout(3000);

  //   let page = await context.newPage();
  //   await page.goto(
  //     "https://www.flipkart.com/mobiles/pr?sid=tyy,4io&otracker=categorytree"
  //   );
  //   await page.locator(`(//div[@class="RG5Slk"])[1]`).click();
  //   await page.goto(`https://www.redbus.in/`);
  //   await page
  //     .locator(`//a[@class="linkButton" and text()="Contact us"]`)
  //     .click();

  //   let page = await context.newPage();
  //   await page.goto(`https://www.redbus.in/`);
  //   let [newPage] = await Promise.all([
  //     page.waitForEvent("popup"),
  //     page.locator(`//a[@class="linkButton" and text()="Contact us"]`).click(),
  //   ]);
  // // await expect(newPage.url()).not.toBe(page.url());
  //   await newPage
  //     .locator(`(//div[@class="rb_main_secondary_item  link"])[3]`)
  //     .click({ force: true });
  //   await newPage.waitForTimeout(3000);

  let page = await context.newPage();
  await page.goto(`https://demoapps.qspiders.com/ui/browser?sublist=0`);
  let [newPage] = await Promise.all([
    page.waitForEvent("popup"),
    page.getByRole("button", { name: "view more" }).first().click(),
  ]);

  await newPage
    .getByRole("button", { name: "Add to Cart" })
    .click({ button: "left" });
  await newPage.waitForTimeout(3000);
});
