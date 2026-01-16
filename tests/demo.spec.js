import { test } from "@playwright/test";

test.only("demo", async ({ browser }) => {
  let context = await browser.newContext();
  let page = await context.newPage();
  // await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
  // await page.locator('//input[@placeholder="Enter your name"]').fill("muthu");
  // await page
  //   .locator('//input[@placeholder="Enter Your Email"]')
  //   .type("@gmail.com");
  // await page.locator('//button[@type="submit" and text()="Register"]').click();

  // let x = await page
  //   .locator(
  //     '//span[@class="bg-gradient-to-r from-orange-400 to-orange-600 text-white rounded-full text-center relative py-1 font-bold text-[20px] w-[50%]"]'
  //   )
  //   .textContent();
  // console.log(x);

  // await page
  //   .getByRole("textbox", { name: "Name" })
  //   .waitFor({ state: "visible" });
  // let res = await page.getByRole("textbox", { name: "Name" }).isVisible();
  // console.log(res);

  await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
  // await page.locator("#attended_c").click();
  // let res = await page.locator("#attended_c").isChecked();

  await page
    .locator('//input[@placeholder="Enter your name"]')
    .waitFor({ state: "visible", timeout: 5000 });
  let res = await page
    .locator('//input[@placeholder="Enter your name"]')
    .isVisible();
  console.log(res);
});

//! npx playwright test tests/demo.spec.js --headed
