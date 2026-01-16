import { test } from "@playwright/test";
import path from "path";

test("upload", async ({ page }) => {
  await page.goto(`https://testautomationpractice.blogspot.com/`);
  //~ upload single file
  //   await page
  //     .locator(`//input[@id="singleFileInput"]`)
  //     .setInputFiles("C:/Users/User/Desktop/pp/uploadFiles/demo.txt");
  //   await page.getByRole("button", { name: "Upload Single File" }).click();
  //   await page.waitForTimeout(4000);

  //! instead of using the complete path of file we can copy relative path but that we should join with current directory name

  //   await page
  //     .locator(`//input[@id="singleFileInput"]`)
  //     .setInputFiles(path.join(__dirname, "../../uploadFiles/demo.txt"));

  //   await page.getByRole("button", { name: "Upload Single File" }).click();
  //   await page.waitForTimeout(4000);

  //~ upload multiple files :

  await page
    .locator(`//input[@id="multipleFilesInput"]`)
    .setInputFiles([
      "C:/Users/User/Desktop/pp/uploadFiles/demo.txt",
      "C:/Users/User/Desktop/pp/uploadFiles/text.xlsx",
    ]);
  await page.locator(`//input[@id="multipleFilesInput"]`).setInputFiles([]);
  await page.getByRole("button", { name: "Upload Multiple Files" }).click();
  await page.waitForTimeout(4000);
});

test.only("download", async ({ page }) => {
  await page.goto(`https://demoapps.qspiders.com/ui/download?sublist=0`);
  await page
    .getByRole("textbox", { name: "Enter text here" })
    .fill(`I am downloading file !!!!`);
  await page.getByRole(`textbox`, { name: "Filename" }).fill(`newFile.txt`);
  let [downloadFile] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole(`button`, { name: "Download" }).click(),
  ]);
  // let filePath = `C:/Users/User/Desktop/pp/download`;
  // let filePath = `c:/Users/User/Desktop/practice`;
  let fileName = downloadFile.suggestedFilename();
  // await downloadFile.saveAs(path.join(filePath, fileName));
  await downloadFile.saveAs(path.join(__dirname, "../../download", fileName));
  console.log(await downloadFile.path());
});
