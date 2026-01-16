class CreateTicket {
  constructor(page) {
    this.subjectInputField = page.locator(`//input[@id="subject"]`);
    this.taskDropDown = page.locator(
      `//select[@class="form-control select" and @name="tasktype"]`
    );
    this.priorityDropDown = page.locator(
      `//select[@class="form-control select" and @name="priority"]`
    );
    this.descriptionTextField = page.locator(`//textarea[@name="description"]`);
    this.sendButton = page.locator(`//input[@type="submit" and @value="Send"]`);
  }
}

export default CreateTicket;
