import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CUSTOMER, PASSWORD, USERS } from './test-data';

/**
 * Regression tests for the bugs reported in docs/BUG_REPORTS.md.
 * They log in as "problem_user", an account with intentional defects.
 *
 * test.fail() means: "this test is EXPECTED to fail while the bug exists".
 * The suite stays green, and if a bug is ever fixed, Playwright reports
 * the test as unexpectedly passing, so we know to remove the annotation.
 */
test.describe('Known bugs (problem_user)', () => {
  let inventory: InventoryPage;

  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(USERS.problem, PASSWORD);
    inventory = new InventoryPage(page);
  });

  test('BUG-01 each product shows its own image', async ({ page }) => {
    test.fail(true, 'BUG-01: every product shows the same broken image');
    const sources = await page.locator('.inventory_item_img img').evaluateAll((imgs) =>
      imgs.map((img) => img.getAttribute('src')),
    );
    expect(new Set(sources).size).toBe(sources.length);
  });

  test('BUG-02 sort by price, low to high, reorders the list', async () => {
    test.fail(true, 'BUG-02: sorting has no effect');
    await inventory.sortBy('lohi');
    const prices = await inventory.priceValues();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('BUG-03 "Remove" on the product list removes the item', async () => {
    test.fail(true, 'BUG-03: Remove button does not update the cart');
    await inventory.addToCart('Sauce Labs Backpack');
    await inventory.addToCart('Sauce Labs Bike Light');
    await inventory.removeFromCart('Sauce Labs Backpack');
    await expect(inventory.cartBadge).toHaveText('1', { timeout: 2000 });
  });

  test('BUG-04 checkout accepts first and last name', async ({ page }) => {
    test.fail(true, 'BUG-04: typing in Last Name overwrites First Name');
    await inventory.addToCart('Sauce Labs Backpack');
    await inventory.openCart();
    await new CartPage(page).checkout();
    const checkout = new CheckoutPage(page);
    await checkout.firstName.fill(CUSTOMER.first);
    await checkout.lastName.fill(CUSTOMER.last);
    await expect(checkout.firstName).toHaveValue(CUSTOMER.first, { timeout: 2000 });
    await expect(checkout.lastName).toHaveValue(CUSTOMER.last, { timeout: 2000 });
  });
});
