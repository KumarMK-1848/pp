import { expect, test } from "@playwright/test";

test("radio-button", async ({ page }) => {
  //   await page.goto(`https://demoapps.qspiders.com/ui/radio?sublist=0`);
  //   await page.locator(`//input[@value="Upi"]`).click();
  //   await page.locator(`//input[@value="Upi"]`).check();
  //   await page.waitForTimeout(3000);
  //   await page.locator(`//input[@value="wallet"]`).click();
  //   await page.waitForTimeout(3000);
  //   await expect(page.locator(`//input[@value="Upi"]`)).not.toBeChecked();
  //   expect(await page.locator(`//input[@value="Upi"]`).isChecked()).toBeFalsy();
});

test.only("checkbox", async ({ page }) => {
  await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0");
  await page.locator(`//input[@id="domain_b"]`).check();
  await page.waitForTimeout(3000);
  await page.locator(`//input[@id="domain_b"]`).uncheck();
  //   await expect(page.locator(`//input[@id="domain_b"]`)).toBeChecked();
  //   expect(
  //     await page.locator(`//input[@id="domain_b"]`).isChecked()
  //   ).toBeTruthy();
  expect(await page.locator(`//input[@id="domain_b"]`).isChecked()).toBeFalsy();
});
