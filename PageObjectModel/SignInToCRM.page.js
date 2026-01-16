class SignInToCRM {
  constructor(page) {
    this.nameInputField = page.locator(`#name`);
    this.emailInputField = page.locator(`#email`);
    this.passwordInputField = page.locator(`#password`);
    this.confirmPasswordInputField = page.locator(`#cpassword`);
    this.contactInputField = page.locator(`#txtpassword`);
    this.maleRadioBtn = page.locator(`//input[@type="radio" and @value="m"]`);
    this.femaleRadioBtn = page.locator(`//input[@type="radio" and @value="f"]`);
    this.submitButtonInput = page.locator(
      `//input[@class="btn btn-primary btn-cons pull-right"]`
    );
  }
}

export default SignInToCRM;
