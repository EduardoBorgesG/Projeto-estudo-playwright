import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CUSTOMER, PASSWORD, USERS } from './test-data';

test.describe('Checkout', () => {
  let checkout: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(USERS.standard, PASSWORD);
    const inventory = new InventoryPage(page);
    await inventory.addToCart('Sauce Labs Backpack');
    await inventory.addToCart('Sauce Labs Bolt T-Shirt');
    await inventory.openCart();
    await new CartPage(page).checkout();
    checkout = new CheckoutPage(page);
  });

  test('TC-14 end-to-end purchase is completed', async () => {
    await checkout.fillInformation(CUSTOMER.first, CUSTOMER.last, CUSTOMER.zip);
    await checkout.finishButton.click();
    await checkout.expectOrderComplete();
  });

  test('TC-15 order total = sum of items + tax', async () => {
    await checkout.fillInformation(CUSTOMER.first, CUSTOMER.last, CUSTOMER.zip);

    const prices = (await checkout.itemPrices.allTextContents()).map((p) => Number(p.replace('$', '')));
    const expectedSubtotal = prices.reduce((sum, p) => sum + p, 0);

    const subtotal = await checkout.amount(checkout.subtotal);
    const tax = await checkout.amount(checkout.tax);
    const total = await checkout.amount(checkout.total);

    expect(subtotal).toBeCloseTo(expectedSubtotal, 2);
    expect(total).toBeCloseTo(subtotal + tax, 2);
  });

  // Required-field validation, one test per empty field.
  const missingFields = [
    { id: 'TC-16', first: '', last: CUSTOMER.last, zip: CUSTOMER.zip, message: 'Error: First Name is required' },
    { id: 'TC-17', first: CUSTOMER.first, last: '', zip: CUSTOMER.zip, message: 'Error: Last Name is required' },
    { id: 'TC-18', first: CUSTOMER.first, last: CUSTOMER.last, zip: '', message: 'Error: Postal Code is required' },
  ];

  for (const c of missingFields) {
    test(`${c.id} shows "${c.message}"`, async () => {
      await checkout.fillInformation(c.first, c.last, c.zip);
      await expect(checkout.error).toHaveText(c.message);
    });
  }
});
