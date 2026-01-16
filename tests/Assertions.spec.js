import { test, expect } from "@playwright/test";

test("assertions", async ({ browser }) => {
  let context = await browser.newContext();
  let page = await context.newPage();
  //   await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
  //   await expect(
  //     page.locator(
  //       `//span[text()="Write a script to enter data into Text field?"]`
  //     )
  //   ).toBeAttached({ timeout: 1000 });

  //   await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0");
  //   await page.locator(`//input[@id="domain_b"]`).click();
  //   await expect(page.locator(`//input[@id="domain_b"]`)).toBeChecked({
  //     checked: false,
  //   });

  await page.goto(`https://demoapps.qspiders.com/ui?scenario=1`);
  //   await expect(page.locator(`//button[@type="submit"]`)).toHaveAccessibleName(
  //     "Register",
  //     { ignoreCase: true }
  //   );

  //   await expect(page.locator(`//input[@id="email"]`)).toBeDisabled()
  //   await expect(page.locator(`//input[@id="email"]`)).toBeEnabled();
  //   await expect(page.locator(`//input[@id="email"]`)).toBeEditable();
  //   await expect(page.locator(`//input[@id="email"]`)).toBeEmpty();
  //   await page.click(`//input[@id="email"]`);
  //   await expect(page.locator(`//input[@id="email"]`)).toBeFocused();
  //   await expect(page.locator(`//input[@id="email"]`)).toBeInViewport({
  //     ratio: 0.5,
  //   });
  //   await expect(page.locator(`//input[@id="email"]`)).toBeVisible({
  //     visible: false,
  //   });
  //   let locator = page.locator(
  //     `//span[text()="Write a script to enter data into Text field?"]`
  //   );
  //   await expect(locator).toContainText("Write a ScripT", { ignoreCase: true });

  //   await expect(
  //     page.locator(
  //       `//span[@class="absolute text-slate-600 text-[18px] bg-gray-100"]`
  //     )
  //   ).toContainClass("absolute");

  await expect(
    page.locator(
      `//span[@class="absolute text-slate-600 text-[18px] bg-gray-100"]`
    )
  ).toHaveClass("absolute text-slate-600 text-[18px] bg-gray-100");

  //   await expect(page.locator(`//button[@type="submit"]`)).toHaveAttribute(
  //     "class"
  //   );
});

test("part-2", async ({ page }) => {
  //   await page.goto(`https://demoapps.qspiders.com/ui?scenario=1`);
  //   await expect(
  //     page.locator(`//form[@class="space-y-4 md:space-y-6"]`)
  //   ).toHaveCount(1);
  //   await expect(page.locator(`//button[@type="submit"]`)).toHaveRole("button");
  //   let locator = page.locator(`//button[@type="submit"]`);
  //   locator.screenshot({ path: "" });
  //   await expect(locator).toHaveScreenshot({
  //     path: "tests/screensort/part-2-1-win32.png",
  //   });
  //   await expect(locator).toHaveText("Register");
  //   await expect(
  //     page.locator(
  //       `//span[text()="Write a script to enter data into Text field?"]`
  //     )
  //   ).toHaveText("Write a script to enter data into Text field?");
  //   await page.locator(`//input[@id="email"]`).fill("kumarmk8055@gmail.com");
  //   await expect(page.locator(`//input[@id="email"]`)).toHaveValue(
  //     "kumarmk8055@gmail.com"
  //   );
  //~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
  //   page.goto(`https://demoapps.qspiders.com/ui/dropdown?sublist=0`);
  //   await page.locator(`//select[@id="select3"]`).selectOption("India");
  //   await page.waitForTimeout(2000);
  //   await expect(page.locator(`//select[@id="select3"]`)).toHaveValue("India");
  //   await page.goto("https://www.amazon.in/");
  //   await expect(page).toHaveTitle(
  //     "Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in"
  //   );
  //   await expect(page).toHaveURL("https://www.amazon.in/");
});

test.only("part-3", async ({ page }) => {
  await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
  //   await page.locator(`//input[@id="name"]`).fill("kumar mk");
  //   let value = await page.locator(`//input[@id="name"]`).inputValue();
  //   expect(value).toBe("kumar mk");

  //   await expect(0.1 + 0.2).toBeCloseTo(0.3, 5); //! passed
  //   await expect(0.1 + 0.2).toBe(0.3); //~ failed

  //   let value = undefined;
  //   await expect(value).toBeDefined();
  //   await expect(value).toBeFalsy();

  //   await expect(page).toBeInstanceOf(page);
  //   class Example {}
  //   await expect(new Example()).toBeInstanceOf(Example);

  //   let value = "Welcome to the world of Mark Antony mame";
  //   await expect(value).toContain("world");

  //   let value = [1, 2, , { name: "kumar" }, 6, 7, 8, 9];
  //   await expect(value).toContain(5);
  //   await expect(new Set(value)).toContain(9);
  //   await expect(value).toContainEqual({ name: "kumar" });

  //   const value = { prop: 1 };
  //   expect(value).toEqual({ prop: 1 });

  const value = {
    a: {
      b: [42],
    },
    c: true,
  };
  //   await expect(value).toHaveProperty("a", { b: [42] });
  await expect(value).toHaveProperty("a.b[0]", 42);
});
