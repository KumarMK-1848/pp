class HomePageCRM {
  constructor(page) {
    this.userSighUpButton = page.locator(
      `//a[@class="btn btn-primary btn-xl rounded-pill mt-5"]`
    );
  }
}
export default HomePageCRM;
