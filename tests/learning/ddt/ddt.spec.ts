// tests/learning/ddt/ddt.spec.ts
import { expect, test } from "@playwright/test";
import { faker } from "@faker-js/faker";
import newProjectData from "../../../assets/ddt/new_project_data.json" with { type: "json" };
import dayjs from "dayjs";
import { LoginPage } from "../../../src/pages/pmtool/login_page.ts";

test.describe("Data Driven Tests", { tag: "@github_actions" }, () => {
  newProjectData.forEach((projectData, index) => {
    test(`${index + 1}. DDT: Create project ${projectData.description}`, async ({
      page,
    }) => {
      const projectName =
        projectData.name_prefix + faker.number.int({ max: 1_000_000 });
      const startDate = getStartDate(projectData.start_date, "YYYY-MM-DD");
      const startDateProjectInfo = getStartDate(
        projectData.start_date,
        "DD/MM/YYYY",
      );
      const username = "pw_academy";
      const password = "Playwright321!";
      const createdBy = "Playwright Akademie";
      console.log("Project start date: " + startDate);

      const loginPage = new LoginPage(page);
      await loginPage
        .open()
        .then((login) => login.login(username, password))
        .then((dashboard) => dashboard.clickProjects())
        .then((projects) => projects.clickAddProject())
        .then((addProject) => addProject.fillName(projectName))
        .then((addProject) =>
          addProject.selectPriorityByLabel(projectData.priority),
        )
        .then((addProject) =>
          addProject.selectStatusByLabel(projectData.status),
        )
        .then((addProject) => addProject.fillStartDate(startDate))
        .then((addProject) =>
          addProject.fillDescription(projectData.description),
        )
        .then((addProject) => addProject.clickSave())
        .then((projectTasks) => projectTasks.clickProjectInfo())
        .then((projectInfo) => projectInfo.createdByHaveText(createdBy))
        .then((projectInfo) =>
          projectInfo.startDateHaveText(startDateProjectInfo),
        )
        .then((projectInfo) =>
          projectInfo.priorityHaveText(projectData.priority),
        )
        .then((projectInfo) => projectInfo.statusHaveText(projectData.status))
        .then((projectInfo) => projectInfo.projectNameHaveText(projectName));
    });
  });
});

function getStartDate(startDate: string, format: string) {
  let formattedStartDate = "$INVALID_DATE";

  switch (startDate) {
    case "today":
      formattedStartDate = dayjs().format(format);
      break;
    case "tomorrow":
      formattedStartDate = dayjs().add(1, "day").format(format);
      break;
    case "yesterday":
      formattedStartDate = dayjs().subtract(1, "day").format(format);
      break;
    default:
      expect(
        false,
        "getStartDate() ERROR - Invalidat startDate: string, only allowed values: `today`, `tomorrow`, `yesterday`",
      ).toBeTruthy();
  }
  return formattedStartDate;
}
