import { expect, test } from "@playwright/test";

test("dialog", async ({ page }) => {
  await page.goto(`https://testautomationpractice.blogspot.com/`);
  //   await page.waitForTimeout(3000);
  //   await page.getByRole("button", { name: "Simple Alert" }).click();
  //   await page.waitForTimeout(3000);
  //   await page.getByRole("button", { name: "Confirmation Alert" }).click();
  //   await expect(await page.locator(`//p[@id="demo"]`)).toContainText("Cancel");
  //   await page.waitForTimeout(3000);
  //   await page.getByRole("button", { name: "Prompt Alert" }).click();
  //   await expect(await page.locator(`//p[@id="demo"]`)).toContainText(
  //     "cancelled"
  //   );

  //   await page.waitForTimeout(3000);

  //   page.on("dialog", (dialog) => {
  //     dialog.accept("kumar");
  //   }); //! goint to accept all the three cases below :
  //   await page.waitForTimeout(3000);
  //   await page.getByRole("button", { name: "Simple Alert" }).click();
  //   await page.waitForTimeout(3000);
  //   await page.getByRole("button", { name: "Confirmation Alert" }).click();
  //   await page.waitForTimeout(3000);
  //   await page.getByRole("button", { name: "Prompt Alert" }).click();
  //   await page.waitForTimeout(3000);

  page.on("dialog", async (dialog) => {
    if (dialog.type() == "alert") await dialog.accept();
    else if (dialog.type() == "confirm") {
      await dialog.dismiss();
    } else {
      if (dialog.defaultValue() == "kumar mk")
        console.log(dialog.defaultValue());
      else await dialog.accept("kumar mk");
    }
  }); //! goint to accept all the three cases below :
  await page.waitForTimeout(3000);
  await page.getByRole("button", { name: "Simple Alert" }).click();
  await page.waitForTimeout(3000);
  await page.getByRole("button", { name: "Confirmation Alert" }).click();
  await expect(await page.locator(`#demo`)).toContainText(`Cancel`);
  await page.waitForTimeout(3000);
  await page.getByRole("button", { name: "Prompt Alert" }).click();
  await expect(await page.locator(`#demo`).textContent()).toBe(
    "Hello kumar mk! How are you today?"
  );
  await page.waitForTimeout(3000);
});

test.only("handle Dialogs using page.once", async ({ page }) => {
  await page.goto(`https://testautomationpractice.blogspot.com/`);
  await page.getByRole("button", { name: "Simple Alert" }).click();
  await page.waitForTimeout(3000);
  await page.getByRole("button", { name: "Confirmation Alert" }).click();
  await page.waitForTimeout(3000);
  page.once("dialog", async (dialog) => {
    await dialog.accept("kumar mk");
  });
  await page.getByRole("button", { name: "Prompt Alert" }).click();
  await page.reload();
  await page.waitForTimeout(3000);
  await page.getByRole("button", { name: "Prompt Alert" }).click();
});
