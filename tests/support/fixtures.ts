import { test as base, expect, type Page } from '@playwright/test';
import { validUser } from './test-data';

interface Fixtures {
  /** A page where the demo user is already signed in and the task list has loaded. */
  signedInPage: Page;
}

/**
 * Almost every task test needs a signed-in user, so the sign-in steps live in one fixture
 * instead of being copy-pasted into each test.
 */
export const test = base.extend<Fixtures>({
  signedInPage: async ({ page }, use) => {
    await page.goto('/');
    await page.getByLabel('Email').fill(validUser.email);
    await page.getByLabel('Password').fill(validUser.password);
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.getByRole('heading', { name: 'My tasks' })).toBeVisible();

    await use(page);
  },
});

export { expect };
