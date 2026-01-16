import { test } from "@playwright/test";

test("basic-mouse-actions", async ({ page }) => {
  // await page.goto(`https://demoapps.qspiders.com/ui/button?sublist=0`);
  // await page
  //   .locator(`//button[@id="btn"]`)
  //   .click({ button: "left", modifiers: ["Shift", "Control"] });
  // await page.waitForTimeout(3000);
  // await page.goto(
  //   `https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1`
  // );
  // await page.locator(`#btn_a`).click({ button: "right" });
  // await page.waitForTimeout(2000);
  // await page.goto(
  //   `https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2`
  // );
  // await page.locator(`#btn_a`).dblclick({ button: "left" });
  // await page.locator(`#btn_a`).click({ button: "left", clickCount: 2 });
  // await page.waitForTimeout(2000);
  // await page.goto(
  //   `https://demoapps.qspiders.com/ui/button/buttonDisabled?sublist=4`
  // );
  // await page.waitForTimeout(3000);
  // await page.locator("#submitButton").click({ force: true });
  // await page.locator("#submitButton").dispatchEvent("click");
  // await page.waitForTimeout(3000);
  // await page.goto(`https://demoapps.qspiders.com/ui/clickHold?sublist=0`);
  // await page.hover(`#circle`);
  // await page.mouse.down();
  // await page.waitForTimeout(3000);
  // await page.mouse.up();
  // await page.waitForTimeout(3000);

  await page.goto(`https://demoapps.qspiders.com/ui/mouseHover?sublist=0`);
  await page.hover(`//img[@class="w-5 h-5 mt-5 ml-3 cursor-pointer "]`);
  await page.waitForTimeout(3000);
  await page.mouse.move(100, 200);
  await page.waitForTimeout(3000);
});

test("scrolling", async ({ page }) => {
  await page.goto(`https://demoapps.qspiders.com/ui/scroll/newTabVertical`);
  await page.waitForTimeout(3000);
  await page.locator(`//input[@type="checkbox"]`).scrollIntoViewIfNeeded();
  await page.waitForTimeout(3000);
  // await page.waitForTimeout(3000);
  // await page.mouse.wheel(0, 1200);
  // await page.waitForTimeout(3000);
  // await page.mouse.wheel(0, -1200);

  // await page.goto(`https://demoapps.qspiders.com/ui/scroll/newTabHorizontal`);
  // await page.waitForTimeout(3000);
  // await page.mouse.wheel(1000, 0);
  // await page.waitForTimeout(3000);
  // await page.mouse.wheel(-1000, 0);
  // await page.waitForTimeout(3000);
});

test("drag and drop", async ({ page }) => {
  // await page.goto(`https://demoapps.qspiders.com/ui/dragDrop?sublist=0`);
  // await page.waitForTimeout(3000);
  // await page.getByText("Drag Me", { exact: true }).hover();
  // await page.waitForTimeout(3000);
  // await page.mouse.down();
  // await page.mouse.move(200, 200);
  // await page.waitForTimeout(3000);
  // await page.mouse.up();
  // await page.goto(
  //   `https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2`
  // );
  // await page.getByText("Mobile Charger").hover();
  // await page.mouse.down();
  // await page.waitForTimeout(3000);
  // await page
  //   .locator(
  //     `//div[text()="Laptop Accessories"]/parent::div[@class="drop-column min-h-[200px] bg-slate-100"]`
  //   )
  //   .hover();
  // await page.mouse.up();
  // await page.waitForTimeout(3000);

  await page(
    "https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2"
  );
  // await page.getByText("Laptop Charger").hover();
  // await page.mouse.down();
  // await page.waitForTimeout(3000);
  // let box = await page
  //   .locator(
  //     `//div[text()="Laptop Accessories"]/parent::div[@class="drop-column min-h-[200px] bg-slate-100"]`
  //   )
  //   .boundingBox();
  // await page.mouse.move(box.x, box.y);
  // await page.waitForTimeout(3000);

  await page
    .getByText("Laptop Charger")
    .dragTo(
      page.locator(
        `//div[text()="Laptop Accessories"]/parent::div[@class="drop-column min-h-[200px] bg-slate-100"]`
      )
    );
});

//!!! key board actions :

test("keyboard", async ({ page }) => {
  await page.goto(`https://demoapps.qspiders.com/ui?scenario=1`);
  // await page.locator(`//input[@id="name"]`).fill("muthu");
  // await page.locator(`//input[@id="name"]`).type("muthu");
  await page.locator(`//input[@id="name"]`).click();
  // await page.keyboard.type("muthu");
  await page.keyboard.insertText("muthu");
  await page.waitForTimeout(2000);
  await page.keyboard.down("Space");
  await page.keyboard.up("Space");
  await page.keyboard.down("S");
  await page.keyboard.up("S");
  await page.waitForTimeout(2000);

  await page.keyboard.press("Tab");
  await page.keyboard.insertText("kumarmk8055@gmail.com");
  await page.keyboard.press("Control+A");
  await page.keyboard.press("Control+C");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Control+V");
});

//! how to perform sccroll actions using keys -> arrowup and arrowdown :

test.only("scroll", async ({ page }) => {
  await page.goto(`https://www.amazon.in/`);

  for (let i = 1; i < 11; i++) {
    await page.keyboard.press("ArrowDown");
    await page.waitForTimeout(1000);
  }
  await page.waitForTimeout(10000);
});
