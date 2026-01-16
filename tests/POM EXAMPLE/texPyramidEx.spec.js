import { test } from "@playwright/test";
import HomePageCRM from "../../PageObjectModel/HomePageCRM.page";
import SignInToCRM from "../../PageObjectModel/SignInToCRM.page";
import LogInToCRMPage from "../../PageObjectModel/LogInToCRMPage.page";
import WelcomePageCRM from "../../PageObjectModel/WelcomePageCRM.page";
import CreateTicket from "../../PageObjectModel/CreateTicket.page";
import fs from "fs";
let data = fs.readFileSync(`C:/Users/User/Desktop/pp/testData/e2eData.json`);
let { url, name, email, password, cnpassword, contact, subject, description } =
  JSON.parse(data);

test.only("tek", async ({ page }) => {
  page.on("dialog", async (dialog) => {
    console.log(dialog.message());
    await dialog.accept();
  });
  let home = new HomePageCRM(page);
  let signIn = new SignInToCRM(page);
  let logIn = new LogInToCRMPage(page);
  let welcome = new WelcomePageCRM(page);
  let createTicketPage = new CreateTicket(page);
  // launch url
  await page.goto(url);
  //click on user signup
  await home.userSighUpButton.click();
  await page.waitForTimeout(2000);
  // enter all the fields and click sign up
  await signIn.nameInputField.fill(name);
  await signIn.emailInputField.fill(email);
  await signIn.passwordInputField.fill(password);
  await signIn.confirmPasswordInputField.fill(cnpassword);
  await signIn.contactInputField.fill(contact);
  await signIn.maleRadioBtn.click();
  await signIn.submitButtonInput.click();

  await page.waitForTimeout(3000);
  // handle the alert popup

  // sign in to CRM
  // enter data and click on login/signin button
  await logIn.userNameInput.fill(email);
  await logIn.passwordInput.fill(password);
  await logIn.logInButton.click();

  await page.waitForTimeout(3000);

  // click on create a ticket and enter the data
  await welcome.createTicketLink.click();
  await createTicketPage.subjectInputField.fill(subject);
  await createTicketPage.taskDropDown.selectOption({ value: "ot1" });
  await createTicketPage.priorityDropDown.selectOption({ value: "important" });
  await createTicketPage.descriptionTextField.fill(description);
  await createTicketPage.sendButton.click();
  await page.waitForTimeout(3000);

  //! handle the alert popup

  await welcome.viewTicketLink.click();
  await page.locator(`//span[@class="label label-important"]`).click();
  await page.screenshot({ path: "screensort/ticket-1.png" });
  await page.waitForTimeout(3000);
});
