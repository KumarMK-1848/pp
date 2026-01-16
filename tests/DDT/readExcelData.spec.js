import { test } from "@playwright/test";
import excel from "exceljs";
import path from "path";

test("read test data", async ({ page }) => {
  //   let book = new excel.Workbook();
  //   await book.xlsx.readFile(
  //     path.join(__dirname, `../../testData/excelData.xlsx`)
  //   );
  //   let sheet = await book.getWorksheet("Sheet1");
  //   let data = await sheet.getRow(1).getCell(1).value;
  //   console.log(data);

  let book = new excel.Workbook();
  await book.xlsx.readFile(
    path.join(__dirname, "../../testData/excelData.xlsx")
  );
  let sheet = await book.getWorksheet("Sheet1");

  for (let row = 1; row <= sheet.actualRowCount; row++) {
    for (let c = 1; c <= sheet.actualColumnCount; c++) {
      let data = await sheet.getRow(row).getCell(c).value;
      console.log(data);
    }
  }
});

test.only("test data from excel file", async ({ page }) => {
  let book = new excel.Workbook();
  await book.xlsx.readFile(
    path.join(__dirname, "../../testData/excelData.xlsx")
  );
  let sheet = await book.getWorksheet("Sheet2");
  let allUserData = [];
  for (let r = 1; r <= sheet.actualRowCount; r++) {
    let row = sheet.getRow(r);
    let url = row.getCell(1).value;
    let username = row.getCell(2).value;
    let password = row.getCell(3).value;
    allUserData.push({ url, username, password });
  }
  //   console.log(allUserData);

  for (let { url, username, password } of allUserData) {
    await page.goto(url.hyperlink);
    let [page2] = await Promise.all([
      page.waitForEvent("popup"),
      page.getByRole("link", { name: "Small CRM" }).click(),
    ]);
    await page2.getByRole("link", { name: "Admin" }).click();
    await page2.locator(`//input[@id="txtusername"]`).fill(username);
    await page2.locator(`//input[@id="txtpassword"]`).fill(password);
    await page2.getByRole("button", { name: "Login" }).click();
    await page2.waitForTimeout(2000);
    await page2.close();
  }
});
