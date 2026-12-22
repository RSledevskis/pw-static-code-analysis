# pw-static-code-analysis

Starter project for the course **Maintaining Playwright Code Quality in the AI Era**.

It is a small Playwright + TypeScript project with a local demo app and a test suite that
**passes, but is full of problems**: the kind of code AI assistants (and tired humans) write
every day. During the course you create your own copy from this template and add
the quality gates that catch those problems automatically, one tool at a time.

## Why automate code quality in the AI era?

AI tools write test code faster than anyone can review it. That code usually runs, and often
passes, while it hides hard-coded sleeps, assertions that can never fail, `any` types, unused
leftovers and inconsistent style. Reviewers miss these at scale. Tools do not.

Automated checks give every contributor, human or AI, the same fast and objective feedback:

- **Prettier**: one formatting style, no style debates in code review.
- **ESLint + typescript-eslint**: catches bugs and risky patterns in TypeScript.
- **eslint-plugin-playwright**: catches Playwright-specific anti-patterns.
- **TypeScript strict mode (`tsc`)**: catches type errors, which Playwright itself never reports.
- **Husky + lint-staged**: runs fast checks before every commit.
- **GitHub Actions**: runs every check again on every pull request.

## What is in the box

| Path                                    | What it is                                                            |
| --------------------------------------- | --------------------------------------------------------------------- |
| `app/index.html`                        | **Task Board**: a tiny demo app (sign in, add, complete, filter).     |
| `scripts/serve.mjs`                     | Static server for the app, using only Node.js built-ins.              |
| `tests/examples/good-practices.spec.ts` | ✅ Reference spec. This is the style we are aiming for.               |
| `tests/features/*.spec.ts`              | ⚠️ "AI-generated" specs with intentional problems.                    |
| `tests/support/`                        | Shared test data and a sign-in fixture.                               |
| `playwright.config.ts`                  | Playwright configuration (Chromium, base URL, artifacts, web server). |
| `tsconfig.json`                         | Minimal TypeScript config for the editor (strict mode is still off).  |
| `.github/workflows/playwright.yml`      | CI that currently only runs the tests.                                |

Every problem in `tests/` is marked with a comment that names the tool which will catch it:

```ts
// ❌ [ESLint: playwright/no-wait-for-timeout] A hard-coded sleep. ...
await page.waitForTimeout(2000);
```

`⚠️ [Not caught by any tool]` marks the problems that no tool can find, as a reminder that
code review still matters.

## Tech stack

- [Node.js](https://nodejs.org/) 24 LTS (22.22.1 or newer in the 22 line also works)
- [npm](https://docs.npmjs.com/), which comes with Node.js
- [TypeScript](https://www.typescriptlang.org/) 6.0, pinned because `typescript-eslint` does not support version 7 yet
- [Playwright Test](https://playwright.dev/) (`@playwright/test`)

## Prerequisites

- Node.js 24, which includes npm (`nvm use` picks the version from `.nvmrc`). Node.js 22 works
  from 22.22.1; on unsupported versions `npm ci` stops with an `EBADENGINE` error.
- Git

## Installation

1. Create your own repository from this template: click **Use this template** →
   **Create a new repository** at the top of the GitHub page, or open
   [this link](https://github.com/RSledevskis/pw-static-code-analysis/generate). Keep the name
   `pw-static-code-analysis` so the commands below work as written.

2. Clone your new repository:

   ```bash
   git clone https://github.com/<your-username>/pw-static-code-analysis.git
   ```

3. Go into the project folder:

   ```bash
   cd pw-static-code-analysis
   ```

4. Install the dependencies, then the Chromium browser:

   ```bash
   npm ci
   ```

   ```bash
   npm run install-browsers
   ```

`npm ci` is the same command CI uses. It installs exactly the versions in `package-lock.json`
and never changes that file.

Use `npm install` only when you change dependencies on purpose (for example
`npm install -D eslint` later in the course). Then commit `package.json` and
`package-lock.json` together.

## Available commands

| Command                    | What it does                                                   |
| -------------------------- | -------------------------------------------------------------- |
| `npm test`                 | Runs all tests headless.                                       |
| `npm run test:headed`      | Runs the tests in a visible browser window.                    |
| `npm run test:ui`          | Opens Playwright UI mode to run and debug tests interactively. |
| `npm run test:report`      | Opens the HTML report of the last run.                         |
| `npm start`                | Starts the demo app at http://localhost:3000.                  |
| `npm run install-browsers` | Installs the Chromium browser used by the tests.               |

You do not need to start the app yourself: Playwright starts it through the `webServer`
option in `playwright.config.ts` and reuses it if it is already running locally.

The quality commands (`lint`, `lint:fix`, `format`, `format:check`, `typecheck`) are added
during the course.

## Running the tests

```bash
npm test
```

Expected result on a fresh copy: **11 passed, 1 skipped**. Green, and still full of problems.

When a test fails, Playwright keeps a screenshot, a video and a trace in `test-results/`
and opens the HTML report. Open a trace with:

```bash
npx playwright show-trace test-results/<test-folder>/trace.zip
```

## Git hooks

There are none yet. In the course we add **Husky** and **lint-staged** so that every commit
automatically runs ESLint and Prettier on the staged files only. That keeps the hook fast;
the full E2E suite never runs in a hook, it runs in CI.

## Continuous integration

`.github/workflows/playwright.yml` runs on every push and pull request to `main`:

1. Installs Node.js (version from `.nvmrc`).
2. Installs dependencies with `npm ci`, so CI uses exactly `package-lock.json`.
3. Installs Chromium with its system dependencies.
4. Runs the Playwright tests and uploads the HTML report as an artifact.

During the course this workflow grows into a full quality pipeline: lint, format check and
type check run first, and the tests only run when they pass.

## Course roadmap

Follow the steps in this order, because some of them depend on the previous ones:

1. **Prettier**: format everything consistently.
2. **TypeScript strict mode** and a `typecheck` command. Some ESLint rules need strict mode.
3. **ESLint** with `typescript-eslint`: general and TypeScript rules.
4. **eslint-plugin-playwright**: Playwright-specific rules.
5. **Fix every remaining `❌`** in `tests/` until all checks pass.
6. **Husky + lint-staged**: pre-commit checks. They check whole files, so the fixes come first.
7. **GitHub Actions**: quality gates in CI.

## License

[MIT](LICENSE)
