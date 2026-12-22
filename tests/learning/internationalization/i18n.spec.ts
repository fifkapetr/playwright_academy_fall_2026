import { expect, Page, test } from "@playwright/test";
import { translations } from "../../../locales/cs/translations.ts";
import { translations as enTranslations } from "../../../locales/en/translations.ts";
import {
  getCurrentLanguage,
  getTegbTranslations,
} from "../../../locales/i18n.ts";

test("Czech check Tegb main page", async ({ page }) => {
  const czechTranslations = translations;
  await page.goto("https://tegb-frontend-88542200c6db.herokuapp.com/");
  await expect(page.locator('[data-testid="username-input"]')).toHaveAttribute(
    "placeholder",
    czechTranslations.login_username_placeholder,
  );
});

test("English check Tegb main page", async ({ page }) => {
  const englishTranslations = enTranslations;
  await page.goto("https://tegb-frontend-88542200c6db.herokuapp.com/");
  await page.locator('[data-testid="en"]').click();
  await expect(page.locator('[data-testid="username-input"]')).toHaveAttribute(
    "placeholder",
    englishTranslations.login_username_placeholder,
  );
});

const lang = getCurrentLanguage();

test(`[${lang}] - Dynamic language test`, async ({ page }) => {
  await page.goto("https://tegb-frontend-88542200c6db.herokuapp.com/");
  switchLanguage(lang, page);
  await expect(page.locator('[data-testid="registration-link"]')).toHaveText(
    getTegbTranslations().login_lost_password,
  );
  await expect(page.locator('[data-testid="register-button"]')).toHaveText(
    getTegbTranslations().login_register,
  );
  await expect(page.locator('[data-testid="login-button-box"]')).toHaveText(
    getTegbTranslations().login_login,
  );
});

async function switchLanguage(language: string, page: Page) {
  if (language == "cs") {
    await page.locator('[data-testid="cz"]').click();
  } else {
    await page.locator('[data-testid="en"]').click();
  }
}
