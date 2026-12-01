import { test, expect } from "@playwright/test";

test("Exercise: Assert response body", async ({ request }) => {
  const response = await request.get(
    "https://tegb-backend-877a0b063d29.herokuapp.com/eshop/4",
  );
  const responseBody = await response.json();

  expect(responseBody, "responseBody has property userId").toHaveProperty(
    "userId",
  );
  expect(typeof responseBody.active, "responseBody.active is a number").toBe(
    "number",
  );
  expect(responseBody.username, "responseBody.username have a value").toBe(
    "petrfifka",
  );
});
