import { test, expect } from "@playwright/test";

test("Exercise: simple visual check", async ({ page }) => {
  await page.goto("https://tredgate.com/webtrain/contact.html");
  await expect(page).toHaveScreenshot("exercise_contact_form.png");
});
