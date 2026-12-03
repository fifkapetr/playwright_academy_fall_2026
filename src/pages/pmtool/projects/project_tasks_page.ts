import { Locator, Page, expect, test } from "@playwright/test";
import { LoginPage } from "../login_page.ts";
import { ProjectInfoPage } from "./project_info_page.ts";

export class ProjectTasksPage {
  readonly page: Page;
  private readonly profileButton: Locator;
  private readonly logoutButton: Locator;
  private readonly notificationButton: Locator;
  readonly projectInfoButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.profileButton = this.page.locator("#user_dropdown");
    this.logoutButton = this.page.locator("#logout");
    this.notificationButton = this.page.locator("#user_notifications_report");
    this.projectInfoButton = page.locator(".navbar-header .navbar-brand");
  }

  async clickProfile() {
    await expect(this.notificationButton).toBeVisible();
    await this.profileButton.click();
    return this;
  }

  async clickLogout() {
    await this.logoutButton.click();
    return new LoginPage(this.page);
  }

  async logout() {
    await test.step("Logout", async () => {
      await this.clickProfile();
      await this.clickLogout();
    });

    return new LoginPage(this.page);
  }

  async clickProjectInfo(): Promise<ProjectInfoPage> {
    await this.projectInfoButton.click();
    return new ProjectInfoPage(this.page);
  }
}
