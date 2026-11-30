# pw-static-code-analysis

Starter project for the course **Maintaining Playwright Code Quality in the AI Era**.

It is a small Playwright + TypeScript project with a local demo app and a test suite that
**passes, but is full of problems**: the kind of code AI assistants (and tired humans) write
every day. During the course you fork this repository and add the quality gates that catch
those problems automatically, one tool at a time.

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

Every problem in `tests/features` is marked with a comment that names the tool which will catch it:

```ts
// ❌ [ESLint: playwright/no-wait-for-timeout] A hard-coded sleep. ...
await page.waitForTimeout(2000);
```

`⚠️ [Not caught by any tool]` marks the problems that no tool can find, as a reminder that
code review still matters.

## Tech stack

- [Node.js](https://nodejs.org/) 22 or newer (`.nvmrc` pins 24 for CI)
- [Yarn](https://classic.yarnpkg.com/) 1.22, pinned through the `packageManager` field
- [TypeScript](https://www.typescriptlang.org/)
- [Playwright Test](https://playwright.dev/) (`@playwright/test`)

## Prerequisites

- Node.js 22+ (`nvm use` picks the version from `.nvmrc`)
- Corepack (see [Before you start](#before-you-start-use-the-pinned-yarn-version))
- Git

## Before you start: use the pinned Yarn version

This project uses **Yarn 1.22.22**, pinned in the `packageManager` field of `package.json`.
CI uses exactly this version, so your machine should too.

> **Why this matters:** if a newer Yarn (2, 3 or 4) runs in this project, it silently
> "migrates" it: it rewrites `yarn.lock` and creates `.yarnrc.yml` and `.yarn/`.
> Tests still pass locally, but CI fails on the next push with
> `Your lockfile needs to be updated, but yarn was run with --frozen-lockfile`.

1. Enable Corepack (once per machine). Corepack ships with Node.js 22 and 24:

   ```bash
   corepack enable
   ```

   On Node.js 25 or newer, Corepack is no longer bundled. Install it first:

   ```bash
   npm install -g corepack
   ```

2. Inside the project folder, check the Yarn version:

   ```bash
   yarn --version
   ```

   It must print `1.22.22`. If it prints something else, a globally installed Yarn is taking
   priority over Corepack. Remove it and check again:

   ```bash
   npm uninstall -g yarn
   ```

**Already ran the wrong Yarn?** If `git status` shows a modified `yarn.lock` and new
`.yarnrc.yml` or `.yarn/` entries that you did not create on purpose, undo the migration.
If you used `--frozen-lockfile` (see [Installation](#installation)), the newer Yarn stops with
an error before touching `yarn.lock` and only leaves a stray `.yarnrc.yml` behind; the same
commands clean that up.

```bash
git checkout yarn.lock
```

```bash
rm -rf .yarn .yarnrc.yml node_modules
```

```bash
yarn install --frozen-lockfile
```

Never commit a `yarn.lock` that changed when you did not add, remove or upgrade a dependency.

## Installation

1. Fork this repository, then clone your fork:

   ```bash
   git clone git@github.com:<your-username>/pw-static-code-analysis.git
   ```

2. Go into the project folder and confirm the Yarn version (see
   [Before you start](#before-you-start-use-the-pinned-yarn-version)):

   ```bash
   cd pw-static-code-analysis
   ```

   ```bash
   yarn --version
   ```

3. Install the dependencies exactly as locked in `yarn.lock`, then the Chromium browser:

   ```bash
   yarn install --frozen-lockfile
   ```

   ```bash
   yarn install-browsers
   ```

## Available commands

| Command                 | What it does                                                   |
| ----------------------- | -------------------------------------------------------------- |
| `yarn test`             | Runs all tests headless.                                       |
| `yarn test:headed`      | Runs the tests in a visible browser window.                    |
| `yarn test:ui`          | Opens Playwright UI mode to run and debug tests interactively. |
| `yarn test:report`      | Opens the HTML report of the last run.                         |
| `yarn start`            | Starts the demo app at http://localhost:3000.                  |
| `yarn install-browsers` | Installs the Chromium browser used by the tests.               |

You do not need to start the app yourself: Playwright starts it through the `webServer`
option in `playwright.config.ts` and reuses it if it is already running locally.

The quality commands (`lint`, `lint:fix`, `format`, `format:check`, `typecheck`) are added
during the course.

## Running the tests

```bash
yarn test
```

Expected result on a fresh fork: **11 passed, 1 skipped**. Green, and still full of problems.

When a test fails, Playwright keeps a screenshot, a video and a trace in `test-results/`
and opens the HTML report. Open a trace with:

```bash
yarn playwright show-trace test-results/<test-folder>/trace.zip
```

## Git hooks

There are none yet. In the course we add **Husky** and **lint-staged** so that every commit
automatically runs ESLint and Prettier on the staged files only. That keeps the hook fast;
the full E2E suite never runs in a hook, it runs in CI.

## Continuous integration

`.github/workflows/playwright.yml` runs on every push and pull request to `main`:

1. Installs Node.js (version from `.nvmrc`) and the pinned Yarn version through Corepack.
2. Installs dependencies with `yarn install --frozen-lockfile`, so CI uses exactly `yarn.lock`.
3. Installs Chromium with its system dependencies.
4. Runs the Playwright tests and uploads the HTML report as an artifact.

During the course this workflow grows into a full quality pipeline: lint, format check and
type check run first, and the tests only run when they pass.

## Course roadmap

1. **Prettier**: format everything consistently.
2. **ESLint** with `typescript-eslint`: general and TypeScript rules.
3. **eslint-plugin-playwright**: Playwright-specific rules.
4. **TypeScript strict mode** and a `typecheck` command.
5. **Husky + lint-staged**: pre-commit checks.
6. **GitHub Actions**: quality gates in CI.
7. Fix every `❌` in `tests/features` until all checks pass.

## License

[MIT](LICENSE)
