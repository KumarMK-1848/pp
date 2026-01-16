import { test } from "@playwright/test";

test("dropdown", async ({ page }) => {
  //   await page.goto(`https://demoapps.qspiders.com/ui/dropdown?sublist=0`);
  //   await page.waitForTimeout(2000);
  //   await page.locator(`#select3`).selectOption({ index: 7 });
  //   await page.locator(`#select3`).selectOption({ value: "India" });
  //   await page.locator(`#select3`).selectOption({ label: "India" });
  // await page.waitForTimeout(2000);

  //! multiple selects :

  await page.goto(
    `https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1`
  );
  await page.waitForTimeout(2000);
  await page
    .locator("#select-multiple-native")
    .selectOption([{ index: 1 }, { index: 2 }, { index: 3 }]);
  await page.waitForTimeout(2000);
  await page
    .locator(
      `//button[@class="bg-orange-500 p-2 text-white rounded w-[150px]"]`
    )
    .click();
  await page.waitForTimeout(2000);
});

//! how to handle the custom dropdown :

test("custom-dropdown", async ({ page }) => {
  await page.goto(
    `https://www.amazon.in/s?k=shoes&crid=2FUX0E0VKLOQQ&sprefix=shoe%2Caps%2C431&ref=nb_sb_noss_2`
  );
  await page
    .locator(`//select[@id="s-result-sort-select"]`)
    .click({ force: true });
  await page.locator(`//a[@class="a-dropdown-link"]`).first().waitFor();
  let allPath = await page.locator(`//a[@class="a-dropdown-link"]`).all();
  for (let path of allPath) {
    let text = await path.textContent();
    if (text.includes("Best ")) await path.click();
  }
  //! or we can do click the options using dynamic xpath also
});

//! how to handle the autosuggestion dropdown in playwright :

test.only("autosuggestion", async ({ page }) => {
  await page.goto(`https://www.amazon.in/`);
  await page
    .getByPlaceholder("Search Amazon.in", { exact: true })
    .fill("shoes");
  // await page.waitForTimeout(3000);
  await page
    .locator(
      `(//div[@class="s-suggestion s-suggestion-ellipsis-direction"])[1]`
    )
    .waitFor();

  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");

  // let allSuggestions = await page
  //   .locator(`//div[@class="s-suggestion s-suggestion-ellipsis-direction"]`)
  //   .all();
  // for (let option of allSuggestions) {
  //   let text = await option.textContent();
  //   if (text.includes(" for women")) {
  //     await option.click();
  //     break;
  //   }
  // }
  await page.waitForTimeout(3000);
});
