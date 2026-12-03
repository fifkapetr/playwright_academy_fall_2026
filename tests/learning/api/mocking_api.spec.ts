// tests/learning/api/mocking_api.spec.ts
import { test, expect } from "@playwright/test";

const mockedJson = [
  {
    _id: "6458e52258806fbe512a3324",
    userId: 1,
    accountId: "666",
    balance: 5_123_456_789,
    transactionLimits: {
      dailyLimit: 5_123_456,
      monthlyLimit: 9_999,
      _id: "6458e52258806fbe512a3325",
    },
    accountType: "test mocků",
    loginHistory: [],
    transactionHistory: [],
    createdAt: "2026-01-01T12:03:46.954Z",
    __v: 0,
  },
];

test("Mocking API", async ({ page }) => {
  await page.route("*/**/accounts/user/**", async (intercepted) => {
    console.log("Odchytili jsme profilovou API a mockujeme");
    await intercepted.fulfill({
      json: mockedJson,
    });
  });

  await page.goto("http://localhost:3001");
  await page.locator('[data-testid="username"]').fill("fifka_petr");
  await page.locator('[data-testid="password"]').fill("Tredgate2023#");
  const loginResponsePromise = page.waitForResponse(/\/auth\/login/);
  await page.locator('[data-testid="log_in"]').click();
  const loginApiResponse = await loginResponsePromise;
  expect(loginApiResponse.status(), "Login have status 201").toBe(201);
  await page.locator('[data-testid="accounts_section_link"]').click();
  await expect(page.locator('[data-testid="select_account"]')).toBeVisible();
});
