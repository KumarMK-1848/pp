class LogInPage {
  constructor(page) {
    this.userNameTextField = page.locator(`//input[@id="username"]`);
    this.passWordTextField = page.locator(`//input[@id="password"]`);
    this.buttonSubmit = page.getByRole("button", { name: "Submit" });
  }
}

export default LogInPage;
