import { test } from "@playwright/test";

test("locators", async ({ page }) => {
  await page.goto("https://practicetestautomation.com/practice-test-login/");
  //   await page.locator('input[type="text"]').fill("student");
  //   await page.locator('input[type="password"]').fill("Password123");
  //   await page.locator('button[class="btn"]').click();

  await page.locator('//input[@type="text"]').fill("student");
  await page
    .locator('//input[@type="password" and @name="password"]')
    .fill("Password123");
  await page.locator('//button[.="Submit"]').click();
});

//! getBy methods :

test("getBy", async ({ page }) => {
  //   await page.goto("https://demo.nopcommerce.com/login");
  //   await page.getByLabel("Email:", { exact: true }).fill("student");
  //   await page
  //     .getByPlaceholder("Search store", { exact: true })
  //     .fill("computers");
  //   await page.getByText("By creating an account", { exact: false }).click();
  //   await page.getByAltText("nopCommerce demo store", { exact: true }).click();
  //   await page.getByTitle("Notification", { exact: true }).click();
  //   await page.getByRole("textbox", { name: "Email:" }).fill("studying");

  await page.goto("https://www.saucedemo.com/");
  await page.getByTestId("username").fill("hello world");
});

//! web element controls :

test.only("web-element-controls", async ({ page }) => {
  await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
  await page.locator(`//input[@id="name"]`).fill("kumar mk");
  await page.locator(`//input[@id="password"]`).type("12345678");
  // await page.locator(`//button[@type="submit" and text()="Register"]`).click();
  // let a = await page.getByRole("link", { name: "Text Field" }).innerText();
  // let a = await page.getByRole("link", { name: "Text Field" }).textContent();
  // let a = await page.locator(`//input[@id="name"]`).inputValue();
  // console.log(a);

  // let allText = await page
  //   .locator(`//section[@class="poppins text-[14px]"]`)
  //   .allTextContents();
  // console.log(allText);

  // let allElementHandles = await page
  //   .locator(`//section[@class="poppins text-[14px]"]`)
  //   .all();
  // console.log(allElementHandles);

  // let val = await page
  //   .locator(`//input[@id="name"]`)
  //   .getAttribute("placeholder");
  // console.log(val);
});

//! npx playwright test tests/locators.spec.js --debug
