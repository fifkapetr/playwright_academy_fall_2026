// tests/learning/ddt/ddt.spec.ts
import { test } from "@playwright/test";
import { faker } from "@faker-js/faker";
import newProjectData from "../../../assets/ddt/new_project_data.json" with { type: "json" };

test.describe("Data Driven Tests", () => {
  newProjectData.forEach((projectData, index) => {
    test(`${index + 1}. DDT: Create project ${projectData.description}`, async ({
      page,
    }) => {
      const projectName =
        projectData.name_prefix + faker.number.int({ max: 1_000_000 });
    });
  });
});

function getStartDate(startDate: string, format: string) {}
