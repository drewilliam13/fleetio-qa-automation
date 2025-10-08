import { test } from "@playwright/test";
import { LoginPage } from "../../pages/login.page";
import { LeftMenu } from "../../pages/leftMenu.page";
import userdata from "../../fixtures/userdata.json";

test("login and save storage state", async ({ page }) => {
  const { email, password } = userdata.fleetManager;
  const loginPage = new LoginPage(page);
  const leftMenu = new LeftMenu(page);

  await loginPage.login(email, password, true);
  await page.waitForSelector(leftMenu.serviceMenuItem);
  await page.context().storageState({ path: "utils/storageState.json" });
});
