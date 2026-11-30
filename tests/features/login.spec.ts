/**
 * ⚠️ AI-GENERATED SPEC (intentionally problematic)
 *
 * Every test in this file passes. That is the point: green tests are not the same as good tests.
 * Each `❌` comment names the quality gate that will catch the problem once we configure it.
 * Fix them step by step during the course; do not fix them all by hand right now.
 */
// ❌ [ESLint: @typescript-eslint/no-unused-vars] `devices` is imported but never used.
//    Leftovers like this are very common in AI-generated code.
import { test, expect, devices } from "@playwright/test"
import { validUser, invalidUser } from "../support/test-data"

// ❌ [Prettier] Double quotes, missing semicolons, inconsistent indentation and very long lines.
//    Nothing is "wrong", but every author (and every AI tool) formats differently, which makes diffs noisy.

test.describe("Login", () => {

    test("login works", async ({ page }) => {
      await page.goto("/")
        // ❌ [ESLint: playwright/no-raw-locators] CSS selectors are tied to the DOM structure, not to what the user sees.
        await page.locator("#email").fill(validUser.email)
        await page.locator("#password").fill(validUser.password)
        await page.locator("#login-form button").click()

        // ❌ [ESLint: playwright/no-wait-for-timeout] A hard-coded sleep. The app needs ~0.8s today;
        //    on a slow CI machine it needs more and the test becomes flaky. Locally it just wastes time.
        await page.waitForTimeout(2000)

        // ❌ [ESLint: playwright/prefer-web-first-assertions] Reads the value once and never retries.
        expect(await page.getByRole("heading", { name: "My tasks" }).isVisible()).toBe(true)
    })

  test("shows an error for wrong credentials", async ({ page }) => {
    await page.goto("/")
    await page.getByLabel("Email").fill(invalidUser.email)
    await page.getByLabel("Password").fill(invalidUser.password)
    await page.getByRole("button", { name: "Sign in" }).click()

    // ❌ [ESLint: playwright/prefer-web-first-assertions] `textContent()` + `toBe()` checks a snapshot.
    //    Use `await expect(locator).toHaveText(...)`, which waits until the text appears.
    const errorText = await page.getByRole("alert").textContent()
    expect(errorText).toBe("Invalid email or password")
  })

  // ❌ [ESLint: playwright/expect-expect] No assertion at all. This test can only fail if an action throws,
  //    so it does not prove that signing out actually works.
  test("user can sign out", async ({ page }) => {
    await page.goto("/")
    await page.getByLabel("Email").fill(validUser.email)
    await page.getByLabel("Password").fill(validUser.password)
    await page.getByRole("button", { name: "Sign in" }).click()
    await page.getByRole("button", { name: "Sign out" }).click()
  })

  // ❌ [ESLint: playwright/no-skipped-test] Skipped "temporarily" with no reason and no ticket.
  //    Skipped tests silently rot and give a false sense of coverage.
  test.skip("remembers the email after a failed login", async ({ page }) => {
    await page.goto("/")
    await page.getByLabel("Email").fill(invalidUser.email)
    await page.getByRole("button", { name: "Sign in" }).click()
    await expect(page.getByLabel("Email")).toHaveValue(invalidUser.email)
  })
})
