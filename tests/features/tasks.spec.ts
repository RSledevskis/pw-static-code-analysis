/**
 * ⚠️ AI-GENERATED SPEC (intentionally problematic)
 *
 * Every test in this file passes, but most of them would not catch a real bug.
 * Each `❌` comment names the quality gate that will catch the problem once we configure it.
 * `⚠️` marks a problem that NO tool catches: code review still matters.
 */
import { test, expect } from '@playwright/test';
import { validUser } from '../support/test-data';

// ❌ [ESLint: @typescript-eslint/no-explicit-any] `any` switches the type checker off for `page`.
// ❌ [TypeScript strict: noImplicitAny] `title` has no type at all, so it is implicitly `any`.
//    Hint: the sign-in steps are duplicated here and in login.spec.ts; see tests/support/fixtures.ts.
async function addTask(page: any, title) {
  await page.getByLabel('New task').fill(title);
  await page.getByRole('button', { name: 'Add task' }).click();
}

test.describe('Tasks', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Email').fill(validUser.email);
    await page.getByLabel('Password').fill(validUser.password);
    await page.getByRole('button', { name: 'Sign in' }).click();
    // ❌ [ESLint: playwright/no-networkidle] `networkidle` is discouraged; it does not mean "the UI is ready".
    //    Here it resolves while "Loading tasks…" is still shown; the tests below pass only because
    //    their locators happen to auto-wait.
    await page.waitForLoadState('networkidle');
  });

  test('add task', async ({ page }) => {
    await addTask(page, 'Add Prettier');

    // ❌ [ESLint: no-console] Debug output left behind. It clutters CI logs.
    console.log('task added');

    // ❌ [ESLint: playwright/no-unnecessary-assertions] A Locator object is always truthy,
    //    so this assertion can never fail.
    expect(page.getByText('Add Prettier')).toBeTruthy();

    // ⚠️ [Not caught by any tool] A weak assertion: it only proves the input was cleared,
    //    not that the task appeared in the list. Linters check HOW you test, not WHAT you test.
    await expect(page.getByLabel('New task')).toBeEmpty();
  });

  test('complete task', async ({ page }) => {
    const checkbox = page.getByRole('checkbox', { name: 'Configure ESLint' });

    // ❌ [ESLint: playwright/no-conditional-in-test] The test takes a different path depending on the app state.
    //    If the task is already completed, nothing is checked and the test still passes.
    if (!(await checkbox.isChecked())) {
      // ❌ [ESLint: playwright/no-force-option] `force: true` skips actionability checks
      //    (visible, enabled, not covered) and can hide real bugs.
      await checkbox.check({ force: true });
    }

    // ❌ [ESLint: playwright/missing-playwright-await, @typescript-eslint/no-floating-promises]
    //    The assertion is not awaited. The test may finish before it runs, so it never fails.
    expect(checkbox).toBeChecked();
  });

  test('counter', async ({ page }) => {
    await expect(page.getByText(/tasks left/)).toBeVisible();
    // ❌ [ESLint: playwright/no-element-handle] `page.$()` returns an ElementHandle that does not auto-wait.
    const counter = await page.$('#counter');
    const text = await counter.textContent();

    // ❌ [TypeScript strict: strictNullChecks] `counter`, its text and the `match()` result can all be `null`.
    //    This only works because the element happens to exist right now.
    const left = text.match(/\d+/)[0];

    // ❌ [ESLint: eqeqeq] `==` silently converts types ('2' == 2 is true).
    //    TypeScript also reports it: comparing a string with a number is almost always a bug.
    expect(left == 2).toBe(true);
  });

  test('delete task', async ({ page }) => {
    await page.getByRole('button', { name: 'Delete Set up CI pipeline' }).click();

    // ❌ [ESLint: playwright/no-wait-for-timeout] Sleeping "just in case" instead of asserting the result.
    await page.waitForTimeout(500);

    const items = await page.getByRole('listitem').count();
    // ❌ [ESLint: playwright/prefer-to-have-count] Use `await expect(locator).toHaveCount(2)`, which retries.
    expect(items).toBe(2);
  });
});
