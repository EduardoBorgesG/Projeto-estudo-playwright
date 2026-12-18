import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { PASSWORD, USERS } from './test-data';

test.describe('Shopping cart', () => {
  let inventory: InventoryPage;

  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(USERS.standard, PASSWORD);
    inventory = new InventoryPage(page);
  });

  test('TC-11 cart badge counts the products added', async () => {
    await inventory.addToCart('Sauce Labs Backpack');
    await expect(inventory.cartBadge).toHaveText('1');
    await inventory.addToCart('Sauce Labs Bike Light');
    await expect(inventory.cartBadge).toHaveText('2');
  });

  test('TC-12 removing the only product clears the badge', async () => {
    await inventory.addToCart('Sauce Labs Backpack');
    await inventory.removeFromCart('Sauce Labs Backpack');
    await expect(inventory.cartBadge).toBeHidden();
  });

  test('TC-13 cart lists exactly the products added', async ({ page }) => {
    await inventory.addToCart('Sauce Labs Backpack');
    await inventory.addToCart('Sauce Labs Fleece Jacket');
    await inventory.openCart();
    await expect(new CartPage(page).itemNames).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Fleece Jacket',
    ]);
  });
});
