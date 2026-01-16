import { test } from "@playwright/test";
import LogInPage from "../../PageObjectModel/logInPage.page.js";
import fs from "fs";
let jsonData = fs.readFileSync(
  `C:/Users/User/Desktop/pp/testData/logInData.json`
);
let { username, password, url } = JSON.parse(jsonData);

//! hard coded data filling :
// test.only("LogInTest", async ({ page }) => {
//   let logIn = new LogInPage(page);
//   await page.goto(`https://practicetestautomation.com/practice-test-login/`);
//   await logIn.userNameTextField.fill("student");
//   await logIn.passWordTextField.fill("Password123");
//   await logIn.buttonSubmit.click();
//   await page.waitForTimeout(4000);
// });

//! taking data from json file :

// test.only("LogInTest", async ({ page }) => {
//   let logIn = new LogInPage(page);
//   await page.goto(url);
//   await logIn.userNameTextField.fill(username);
//   await logIn.passWordTextField.fill(password);
//   await logIn.buttonSubmit.click();
//   await page.waitForTimeout(4000);
// });
