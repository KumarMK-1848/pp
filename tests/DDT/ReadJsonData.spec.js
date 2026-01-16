import { test } from "@playwright/test";
import fs from "fs";
const jsonData = fs.readFileSync(
  `C:/Users/User/Desktop/pp/testData/data.json`,
  "utf-8"
);
let parseData = JSON.parse(jsonData);
// test.only("read json", async ({ page }) => {
//   await page.goto(parseData.url);
//   await page.locator(`//input[@id="username"]`).fill(parseData.username);
//   await page.locator(`//input[@id="password"]`).fill(parseData.password);
//   await page.getByRole("button", { name: "Submit" }).click();
//   await page.waitForTimeout(4000);
//   if (
//     (await page.title()) == "Logged In Successfully | Practice Test Automation"
//   ) {
//     console.log("logged in successfully");
//   } else {
//     console.log("not logged in");
//   }
// });

test.only("read json", async ({ page }) => {
  for (let v of parseData) {
    await page.goto(v.url);
    await page.locator(`//input[@id="username"]`).fill(v.username);
    await page.locator(`//input[@id="password"]`).fill(v.password);
    await page.getByRole("button", { name: "Submit" }).click();
    if (
      (await page.title()) ==
      "Logged In Successfully | Practice Test Automation"
    ) {
      console.log("logged in successfully");
    } else {
      console.log("not logged in");
    }
    await page.waitForTimeout(4000);
  }
});
