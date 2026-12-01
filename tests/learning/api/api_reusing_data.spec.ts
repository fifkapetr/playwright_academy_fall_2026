// tests/learning/api/api_reusing_data.spec.ts
import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";

test("Reusing Data Between API Calls", async ({ request }) => {
  const username =
    faker.internet.username() + "_" + faker.number.int({ max: 10_000_000 });
  const email = faker.internet.exampleEmail();

  // * 1. request => registrace uživatele a získání userId
  const registrationResponse = await request.post(
    "https://tegb-backend-877a0b063d29.herokuapp.com/eshop/register",
    {
      data: {
        username,
        password: "123456",
        email: email,
      },
    },
  );
  const registrationResponseBody = await registrationResponse.json();
  const userId = registrationResponseBody.userId;

  // * 2. Provolání informací uživatele + jeho kontrola
  const userResponse = await request.get(
    "https://tegb-backend-877a0b063d29.herokuapp.com/eshop",
    {
      params: {
        userId: userId,
      },
    },
  );

  const userResponseBody = await userResponse.json();

  expect(
    userResponseBody.username,
    "userResponseBody.username have a value",
  ).toBe(username);
  expect(userResponseBody.userId, "userResponseBody.userId have a value").toBe(
    userId,
  );
  expect(userResponseBody.email, "userResponseBody.email have a value").toBe(
    email,
  );
});
