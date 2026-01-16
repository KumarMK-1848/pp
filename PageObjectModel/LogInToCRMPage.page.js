class LogInToCRMPage {
  constructor(page) {
    this.userNameInput = page.locator(`//input[@id="txtusername"]`);
    this.passwordInput = page.locator(`//input[@id="txtpassword"]`);
    this.logInButton = page.locator(
      `//button[@class="btn btn-primary btn-cons pull-right"]`
    );
  }
}
export default LogInToCRMPage;
