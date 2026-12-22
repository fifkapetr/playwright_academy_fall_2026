import { test } from "@playwright/test";
import { getCurrentEnv, getEnvData } from "../../../src/data/env.ts";

test(`[${getCurrentEnv()}] Switching Dynamic Environments`, async ({
  page,
}) => {
  await page.goto(getEnvData().tegbFrontendUrl);
  await page.waitForTimeout(2000);
});
