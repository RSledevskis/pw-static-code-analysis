/**
 * ✅ REFERENCE SPEC
 *
 * This file shows the style we are aiming for. It already passes every quality gate
 * we add during the course, so use it as the "golden" example when fixing the specs in tests/features.
 *
 * - User-facing locators (getByRole, getByLabel) instead of CSS/XPath.
 * - Web-first assertions (`await expect(locator).toBeVisible()`) that retry automatically.
 * - No hard-coded sleeps: Playwright auto-waits for elements and assertions.
 * - One behaviour per test, described in plain language.
 * - A fixture only where it removes real duplication (signing in).
 */
import { expect, test } from '../support/fixtures';

test.describe('Task list', () => {
  test('shows the remaining task count after loading', async ({ signedInPage: page }) => {
    await expect(page.getByRole('list', { name: 'Tasks' }).getByRole('listitem')).toHaveCount(3);
    await expect(page.getByText('2 tasks left')).toBeVisible();
  });

  test('adds a new task', async ({ signedInPage: page }) => {
    await page.getByLabel('New task').fill('Add Prettier');
    await page.getByRole('button', { name: 'Add task' }).click();

    await expect(page.getByRole('checkbox', { name: 'Add Prettier' })).not.toBeChecked();
    await expect(page.getByLabel('New task')).toBeEmpty();
    await expect(page.getByText('3 tasks left')).toBeVisible();
  });

  test('completes a task', async ({ signedInPage: page }) => {
    const task = page.getByRole('checkbox', { name: 'Configure ESLint' });

    await task.check();

    await expect(task).toBeChecked();
    await expect(page.getByText('1 task left')).toBeVisible();
  });

  test('shows only completed tasks when the Completed filter is selected', async ({
    signedInPage: page,
  }) => {
    await page.getByRole('button', { name: 'Completed' }).click();

    await expect(page.getByRole('button', { name: 'Completed' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await expect(page.getByRole('list', { name: 'Tasks' }).getByRole('checkbox')).toHaveCount(1);
    await expect(page.getByRole('checkbox', { name: 'Write the first test' })).toBeChecked();
  });
});
