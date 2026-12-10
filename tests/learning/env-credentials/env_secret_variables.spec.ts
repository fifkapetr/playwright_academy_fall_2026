// tests/learning/env-credentials/env_secret_variables.spec.ts
import { test } from "@playwright/test";
import { LoginPage } from "../../../src/pages/pmtool/login_page.ts";

test(
  "Login with environment variables (dotenv)",
  { tag: "@github_actions" },
  async ({ page }) => {
    const username = process.env.PMTOOL_USERNAME as string;
    // ? process.env může vrátit undefined, proto musíme přetypovat na string pomocí "as string", jinak nám TypeScript hodí syntax chybu při použití username:
    // * Argument of type 'string | undefined' is not assignable to parameter of type 'string'.
    // * Type 'undefined' is not assignable to type 'string'.
    const password = process.env.PMTOOL_PASSWORD as string;

    const loginPage = new LoginPage(page);

    await loginPage
      .open()
      .then((login) => login.login(username, password))
      .then((dashboard) => dashboard.assertProfileButtonVisibility());
  },
);
