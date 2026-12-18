# Playwright E2E Tests – Swag Labs (saucedemo.com)

![Playwright Tests](https://github.com/EduardoBorgesG/Projeto-estudo-playwright/actions/workflows/playwright.yml/badge.svg)

End-to-end test automation portfolio project by **Eduardo Borges Guimarães** (Software QA).
It tests the purchase flow of the public demo store [saucedemo.com](https://www.saucedemo.com)
with **Playwright + TypeScript**, and documents the work the way a QA team would:
test plan, test cases, bug reports and CI.

## What is covered
- **22 automated tests**: login, product list and sorting, shopping cart, checkout and order total calculation.
- **4 real defects** found by exploratory testing, written up in [docs/BUG_REPORTS.md](docs/BUG_REPORTS.md), each with a regression test.
- A **test plan** with every test case mapped to its automated test: [docs/TEST_PLAN.md](docs/TEST_PLAN.md).
- **CI** with GitHub Actions: tests run on every push and pull request, and the HTML report is saved as an artifact.

## Techniques used
| Technique | Where |
|---|---|
| Page Object Model | `pages/` – each page's locators and actions live in one class |
| Stable locators | `getByTestId()` with the site's `data-test` attributes |
| Data-driven tests | login errors and checkout required fields (`for` over a table of cases) |
| Web-first assertions | `expect(locator).toHaveText()` waits automatically, no `sleep` |
| Expected failures | `test.fail()` keeps known bugs visible without breaking the build |
| Failure evidence | trace, screenshot and video kept only for failed tests |

## Project structure
```
pages/                 Page Objects (LoginPage, InventoryPage, CartPage, CheckoutPage)
tests/                 Test specs + shared test data
docs/TEST_PLAN.md      Scope, approach, test cases
docs/BUG_REPORTS.md    Defects found
.github/workflows/     CI pipeline
playwright.config.ts   Base URL, reporters, browser, evidence settings
```

## How to run
Requires Node.js 18 or newer.
```bash
npm ci
npx playwright install chromium
npm test              # run all tests (headless)
npm run test:headed   # watch the browser
npm run test:ui       # Playwright UI mode
npm run report        # open the last HTML report
```

## Results
```
22 passed (≈15s)
```
The 4 tests in `known-bugs.spec.ts` are expected to fail while the bugs exist, so Playwright counts them as passed.

## Next steps
- API tests with Playwright `request` (e.g. a public REST API).
- Cross-browser run (Firefox, WebKit).
- Visual comparison with `toHaveScreenshot()`.
