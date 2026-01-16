import { expect, test } from "@playwright/test";

test.only("frameHandle", async ({ page }) => {
  await page.goto(`https://ui.vision/demo/webtest/frames/`);
  //   let frames = await page.frames();
  //   console.log(frames.length); //! 7 -> includes main page as 1 frame and 5 <frame> and 1 <iframe>
  //   for (let frame of frames) {
  //     console.log(await frame.title());
  //   }
  //   console.log(await page.title());

  //   let frame1 = await page.frame({
  //     url: "https://ui.vision/demo/webtest/frames/frame_1.html",
  //   });
  //   await frame1
  //     .locator(`//input[@name="mytext1"]`)
  //     .fill("aaaaaaaaaaaaaaaaaaaaaa");

  //   await expect(
  //     await frame1.locator(`//input[@name="mytext1"]`).inputValue()
  //   ).toContain("aaaaaa");

  //   let frame2 = await page.frameLocator(`//frame[@src="frame_2.html"]`);
  //   await frame2.locator(`//input[@name="mytext2"]`).fill("bbbbbbbbbbbbbbbbb");
  //   await page.waitForTimeout(3000);

  let frame3 = await page
    .locator(`//frame[@src="frame_3.html"]`)
    .contentFrame();
  let frame4 = await frame3.frameLocator(`//iframe[@width="650"]`);
  await frame4.locator(`(//div[@class="AB7Lab Id5V1"])[1]`).click();
  await page.waitForTimeout(3000);
});
