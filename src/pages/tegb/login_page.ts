// src/pages/tegb/login_page.ts
// src/pages/tegb/dashboard_page.ts
import { expect, Locator, Page, test } from "@playwright/test";
import { DashboardPage } from "./dashboard_page.ts";

export class LoginPage {
  private readonly page: Page;
  private readonly url = "http://localhost:3001";
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('[data-testid="username"]');
    this.passwordInput = page.locator('[data-testid="password"]');
    this.loginButton = page.locator('[type="submit"]');
  }

  async open(): Promise<this> {
    await this.page.goto(this.url);
    return this;
  }

  async fillUsername(username: string) {
    await this.usernameInput.fill(username);
    return this;
  }

  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
    return this;
  }

  async clickLogin() {
    await this.loginButton.click();
    return new DashboardPage(this.page);
  }

  async loginSuccessfuly(username: string, password: string) {
    await test.step("Login to TEGB", async () => {
      await this.fillUsername(username);
      await this.fillPassword(password);
      const loginResponsePromise = this.page.waitForResponse(/\/auth\/login/);
      await this.clickLogin();
      const loginResponse = await loginResponsePromise;
      expect(loginResponse.status(), "Login Response is 201").toBe(201);
    });

    return new DashboardPage(this.page);
  }
}
