// tests/learning/api/api_objects.spec.ts

import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { UserApi } from "../../../src/api/tegb/user_api.ts";
import { LoginPage } from "../../../src/pages/tegb/login_page.ts";

test("Register and Login via API to App", async ({ page, request }) => {
  const username =
    faker.internet.username() + faker.number.int({ max: 1_000_000 });
  const password = faker.internet.password();
  const email = faker.internet.exampleEmail();
  const userApi = new UserApi(request);

  // * 1. Registrace (API)
  await userApi.registerUser(username, password, email);

  // * 2. Login (API)
  const loginResponse = await userApi.loginUser(username, password);

  const loginResponseBody = await loginResponse.json();
  const accessToken = loginResponseBody.access_token;

  // * 3. Uložení access tokenu do cookies
  await page.context().addCookies([
    {
      name: "access_token",
      value: accessToken,
      path: "/",
      domain: "localhost",
    },
  ]);

  // * 4. Otevření aplikace pro kontrolu
  await page.goto("http://localhost:3001/app");
  await expect(page.locator('[data-testid="logout_button"]')).toBeVisible();
});

test("Login via Page Objects", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const username = "fifka_petr";
  const password = "Tredgate2023#";

  await loginPage
    .open()
    .then((login) => login.loginSuccessfuly(username, password))
    .then((dashboard) => dashboard.clickLogout());
});
