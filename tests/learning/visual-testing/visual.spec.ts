// tests/learning/visual-testing/visual.spec.ts
import { test, expect } from "@playwright/test";

test.describe("Visual Tests", () => {
  test("Simple Visual Test", async ({ page }) => {
    await page.goto("https://tredgate.com/webtrain/web-actions.html");
    await expect(page).toHaveScreenshot("simple_test.png");
  });

  test("Failing Visual Test", async ({ page }) => {
    await page.goto("https://tredgate.com/webtrain/dynamic-content.html");
    await expect(page).toHaveScreenshot("failing_test.png");
  });

  test("Full Page Visual Test", async ({ page }) => {
    await page.goto("https://tredgate.com/webtrain/web-actions.html");
    await expect(page).toHaveScreenshot("full_page.png", {
      fullPage: true,
    });
  });

  test("Max difference Visual Test", async ({ page }) => {
    await page.goto("https://tredgate.com/webtrain/web-actions.html");
    await expect(page).toHaveScreenshot("pix_diff.png", {
      maxDiffPixels: 200, // ? Maximální rozdíl: 200 px
    });
    await expect(page).toHaveScreenshot("diff_ratio.png", {
      maxDiffPixelRatio: 0.01, // ? Maximální rozdíl: 1 %
    });
  });
});
