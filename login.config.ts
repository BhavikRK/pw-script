import {defineConfig} from "@playwright/test";

export default defineConfig<{username: string; password: string}>({
    // Bounded so Playwright does not scan the whole repo.
    testDir: ".",
    use: {
        baseURL: "https://the-internet.herokuapp.com",
        username: "tomsmith",
        password: "SuperSecretPassword!"
    }
});
