import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/login.page";
import userdata from "../../fixtures/userdata.json";

test("Login as fleet manager", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const { email, password, userId } = userdata.fleetManager;

    // test steps
    await loginPage.open();
    await page.fill(loginPage.emailInput, email);
    await page.fill(loginPage.passwordInput, password);
    await page.click(loginPage.loginButton);

    //verify
    await expect(page).toHaveURL(new RegExp(`/${userId}/.*`));
});