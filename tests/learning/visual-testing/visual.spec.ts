// tests/learning/visual-testing/visual.spec.ts
import { test, expect } from "@playwright/test";
import path from "path";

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

  test("Masking Element", async ({ page }) => {
    await page.goto("https://tredgate.com/webtrain/web-actions.html");
    await expect(page).toHaveScreenshot("masked_elements.png", {
      fullPage: true,
      mask: [page.locator('[data-testid="hover-box"]'), page.locator("#drag1")],
    });
  });

  test("Hide Element with CSS", async ({ page }) => {
    await page.goto("https://tredgate.com/webtrain/dynamic-content.html");
    await expect(page).toHaveScreenshot("hidden_elements.png", {
      fullPage: true,
      stylePath: path.resolve(
        import.meta.dirname,
        "../../../assets/visual_tests.css",
      ),
    });
  });

  test("Image Visual Test", async ({ page }) => {
    await page.goto("https://tredgate.com/webtrain/index.html");
    await expect(page.locator("#playwright-logo")).toHaveScreenshot(
      "image_test.png",
    );
  });

  test("Module Visual Test", async ({ page }) => {
    await page.goto("https://tredgate.com/webtrain/contact.html");
    await expect(
      page.locator('[data-testid="practice-form"]'),
    ).toHaveScreenshot("module.png");
  });

  test("Input Visual Test", async ({ page }) => {
    await page.goto("https://tredgate.com/webtrain/registration.html");
    const phoneInput = page.locator("#phone");
    await phoneInput.fill("TEST");
    await expect(phoneInput).toHaveScreenshot("input.png");
  });
});
