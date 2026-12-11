import {expect, test} from "@playwright/test";

const username = process.env.LOGIN_USERNAME;
const password = process.env.LOGIN_PASSWORD;

test("login with username and password from environment variables", async ({page}) => {
    expect(username, "LOGIN_USERNAME is not set - pass it with --envVars").toBeTruthy();
    expect(password, "LOGIN_PASSWORD is not set - pass it with --envVars").toBeTruthy();

    await page.goto("https://the-internet.herokuapp.com/login");
    await page.locator("#username").fill(username!);
    await page.locator("#password").fill(password!);
    await page.getByRole("button", {name: "Login"}).click();

    // The site only lets the right password through, so this proves the variables were used.
    await expect(page).toHaveURL(/\/secure$/);
    await expect(page.locator("#flash")).toContainText("You logged into a secure area!");

    await page.getByRole("link", {name: "Logout"}).click();
    await expect(page.locator("#flash")).toContainText("You logged out of the secure area!");
});
