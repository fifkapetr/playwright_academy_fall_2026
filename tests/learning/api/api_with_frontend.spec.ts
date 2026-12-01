// tests/learning/api/api_with_frontend.spec.ts
import { test, expect } from "@playwright/test";

test.describe("Frontend with API Tests", () => {
  test("Login API Check", async ({ page }) => {
    await page.goto("http://localhost:3001");
    await page.locator('[data-testid="username"]').fill("fifka_petr");
    await page.locator('[data-testid="password"]').fill("Tredgate2023#");
    const loginResponsePromise = page.waitForResponse(/\/auth\/login/); // ? Zapíná listenera na odpověď requestu -> test běží dál, protože nedáváme await
    await page.locator('[data-testid="log_in"]').click();
    const loginApiResponse = await loginResponsePromise; // ? Zastaví test do té doby, než se odchytí odpověď /auth/login requestu

    // * Asserty Requestu
    const loginRequest = loginApiResponse.request();
    expect(loginRequest.url(), "Login Request URL has Value").toBe(
      "http://localhost:3000/auth/login",
    );
    expect(loginRequest.method(), "Login Request method is POST").toBe("POST");
    const loginRequestBody = await loginRequest.postDataJSON();
    expect(
      loginRequestBody.username,
      "loginRequestBody.username have a value",
    ).toBe("fifka_petr");

    // * Asserty Response
    expect(loginApiResponse.status(), "Login have status 201").toBe(201);
    const loginResponseBody = await loginApiResponse.json();
    expect(
      loginResponseBody.access_token,
      "loginResponseBody.access_token is defined",
    ).toBeTruthy();
  });
});
