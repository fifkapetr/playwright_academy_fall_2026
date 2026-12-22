import { test } from "@playwright/test";
import { faker } from "@faker-js/faker";

export type UserData = {
  username: string;
  password: string;
  email: string;
  role: "admin" | "user" | "manager";
  address: { street: string; number: string; city: string; zipCode: string };
};

test("Data in Object Literals", async () => {
  const userData: UserData = {
    username: "petaF",
    password: "123456",
    email: faker.internet.exampleEmail(),
    role: "admin",
    address: {
      street: "Nová",
      number: "123",
      city: "Praha",
      zipCode: "10000",
    },
  };

  console.log(userData.username);
  console.log(userData.address.street);
  logFormData(userData);
});

function logFormData(userData: UserData) {
  console.log("Username: " + userData.username);
  console.log("Password: " + userData.password);
  console.log("Email: " + userData.email);
  console.log("Role: " + userData.role);
  console.log(
    `Address: ${userData.address.street} ${userData.address.number}, ${userData.address.zipCode} ${userData.address.city}`,
  );
}
