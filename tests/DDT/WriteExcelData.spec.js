import { test } from "@playwright/test";
import excel from "exceljs";
import path from "path";

test.only("write excel data", async ({ page }) => {
  let book = new excel.Workbook();
  await book.xlsx.readFile(
    path.join(__dirname, `../../testData/excelData.xlsx`)
  );
  book.addWorksheet("Sheet6");
  let sheet = book.getWorksheet("Sheet6");
  //   sheet.getRow(1).getCell(1).value = "hello world";

  //! how to store multiple data from other page:

  await page.goto(`https://www.amazon.in/`);
  await page.locator(`//input[@id="twotabsearchtextbox"]`).fill(`shoes`);
  await page
    .locator(`//div[@class="s-suggestion-container"]`)
    .first()
    .waitFor();
  let allText = await page
    .locator(`//div[@class="s-suggestion-container"]`)
    .allTextContents();
  console.log(allText);

  for (let [index, val] of allText.entries()) {
    sheet.getRow(index + 1).getCell(1).value = val;
  }

  await book.xlsx.writeFile(
    path.join(__dirname, `../../testData/excelData.xlsx`)
  );
});
