# Test Plan – Swag Labs (saucedemo.com)

## 1. Scope
Functional tests of the main purchase flow of the demo store <https://www.saucedemo.com>:
login, product list, shopping cart and checkout.

**Out of scope:** performance, security, accessibility, payment gateway (the site has no real payment), mobile browsers.

## 2. Approach
- **Automated E2E tests** with Playwright + TypeScript, Page Object Model.
- **Exploratory testing** with the special demo accounts (`problem_user`) to find defects. Findings are in [BUG_REPORTS.md](BUG_REPORTS.md).
- Positive cases, negative cases and **boundary/required-field validation**.
- **Data-driven tests** for login and checkout errors (one table of inputs, one test per row).

## 3. Environment
| Item | Value |
|---|---|
| URL | https://www.saucedemo.com |
| Browser | Chromium (Desktop Chrome profile) |
| Test data | Public demo accounts, password `secret_sauce` |
| CI | GitHub Actions, on every push and pull request |

## 4. Entry and exit criteria
- **Entry:** site reachable; demo accounts valid.
- **Exit:** all P1 cases pass; every failure is either fixed or logged as a bug with a regression test.

## 5. Test cases

| ID | Area | Case | Priority | Type | Automated in |
|---|---|---|---|---|---|
| TC-01 | Login | Valid user logs in and sees "Products" | P1 | Positive | `login.spec.ts` |
| TC-02 | Login | Locked out user gets "user has been locked out" | P1 | Negative | `login.spec.ts` |
| TC-03 | Login | Empty username → "Username is required" | P2 | Validation | `login.spec.ts` |
| TC-04 | Login | Empty password → "Password is required" | P2 | Validation | `login.spec.ts` |
| TC-05 | Login | Wrong password → "do not match any user" | P1 | Negative | `login.spec.ts` |
| TC-06 | Login | Opening `/inventory.html` without login is blocked | P1 | Security (access) | `login.spec.ts` |
| TC-07 | Products | List shows 6 products | P2 | Positive | `inventory.spec.ts` |
| TC-08 | Products | Sort price low → high | P2 | Positive | `inventory.spec.ts` |
| TC-09 | Products | Sort price high → low | P2 | Positive | `inventory.spec.ts` |
| TC-10 | Products | Sort name Z → A | P3 | Positive | `inventory.spec.ts` |
| TC-11 | Cart | Badge counts products added | P1 | Positive | `cart.spec.ts` |
| TC-12 | Cart | Removing the only product hides the badge | P2 | Positive | `cart.spec.ts` |
| TC-13 | Cart | Cart lists exactly the products added | P1 | Positive | `cart.spec.ts` |
| TC-14 | Checkout | End-to-end purchase shows "Thank you for your order!" | P1 | E2E | `checkout.spec.ts` |
| TC-15 | Checkout | Item total = sum of prices; Total = item total + tax | P1 | Calculation | `checkout.spec.ts` |
| TC-16 | Checkout | Empty first name → "First Name is required" | P2 | Validation | `checkout.spec.ts` |
| TC-17 | Checkout | Empty last name → "Last Name is required" | P2 | Validation | `checkout.spec.ts` |
| TC-18 | Checkout | Empty postal code → "Postal Code is required" | P2 | Validation | `checkout.spec.ts` |
| BUG-01..04 | Various | Regression tests for the bugs found | – | Regression | `known-bugs.spec.ts` |

## 6. Risks
- The site is a public demo maintained by a third party: texts, prices or selectors can change without notice.
- Tests depend on network access to saucedemo.com.
