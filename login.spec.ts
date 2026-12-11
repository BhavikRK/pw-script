import {test as base, expect} from "@playwright/test";

export type LoginOptions = {
    username: string;
    password: string;
};

const test = base.extend<LoginOptions>({
    username: ["", {option: true}],
    password: ["", {option: true}]
});

test("login with the password from the config file", async ({page, username, password}) => {
    expect(password, "password must be set in the config file's `use` block").not.toBe("");

    await page.goto("/login"); // baseURL comes from the config
    await page.locator("#username").fill(username);
    await page.locator("#password").fill(password);
    await page.getByRole("button", {name: "Login"}).click();

    // The site only lets the right password through, so this proves the config value was used.
    await expect(page).toHaveURL(/\/secure$/);
    await expect(page.locator("#flash")).toContainText("You logged into a secure area!");

    await page.getByRole("link", {name: "Logout"}).click();
    await expect(page.locator("#flash")).toContainText("You logged out of the secure area!");
});
