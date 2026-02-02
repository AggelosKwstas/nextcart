import { test as setup, expect } from "@playwright/test";

const authFile = "playwright/.auth/user.json";

setup("authenticate", async ({ page }) => {
  await page.goto("/login");
  await page.getByTestId("email-input").waitFor({ state: "visible" });
  await page.getByTestId("email-input").fill(process.env.TEST_USER_EMAIL);
  await page.getByTestId("password-input").fill(process.env.TEST_USER_PASSWORD);
  await page.click('button[type="submit"]');

  await expect(page).toHaveURL("/client/catalog");

  await page.context().storageState({ path: authFile });
});
