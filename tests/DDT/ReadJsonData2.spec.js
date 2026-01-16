import { test } from "@playwright/test";
import fs from "fs";
let jsonData = fs.readFileSync(`C:/Users/User/Desktop/pp/testData/data2.json`);
let parse = JSON.parse(jsonData);

test.only("demo", async ({ page }) => {
  for (let data in parse) {
    for (let value of parse[data]) {
      await page.goto(value.url);
      await page.locator(`//input[@id="username"]`).fill(value.username);
      await page.locator(`//input[@id="password"]`).fill(value.password);
      await page.getByRole("button", { name: "Submit" }).click();
      if (
        (await page.title()) ==
        "Logged In Successfully | Practice Test Automation"
      ) {
        console.log("logged in successfully");
      } else {
        console.log("not logged in");
      }
    }
  }
});
