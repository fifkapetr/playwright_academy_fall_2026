// tests/learning/texts-dictionaries/dictionaries.spec.ts
import { test } from "@playwright/test";
import { pmtoolTexts } from "../../../assets/dictionaries/dictionary.ts";
import { LoginPage } from "../../../src/pages/pmtool/login_page.ts";

test("Using Dictionaries to reuse Texts", async ({ page }) => {
  const texts = pmtoolTexts; // ? Nemusím používat přímo promennou, pmtoolTexts můžu použít i napřímo
  const loginPage = new LoginPage(page);
  const username = process.env.PMTOOL_USERNAME as string;
  const password = process.env.PMTOOL_PASSWORD as string;

  await loginPage
    .open()
    .then((login) => login.assertLoginHeader(texts.login.header))
    .then((login) => login.login(username, password))
    .then((dashboard) =>
      dashboard.assertAppNameAnchor(texts.dashboard.appName),
    );
});
