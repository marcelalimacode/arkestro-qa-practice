import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { Given, When, Then } = createBdd();

Given('I am on the login page', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
});

When('I log in with {string} and {string}', async ({ page }, username: string, password: string) => {
  await page.locator('#user-name').fill(username);
  await page.locator('#password').fill(password);
  await page.locator('#login-button').click();
});

Then('I should see the products page', async ({ page }) => {
  await expect(page).toHaveURL(/inventory/);
});

Then('I should see the error {string}', async ({ page }, message: string) => {
  await expect(page.locator('[data-test="error"]')).toContainText(message);
});