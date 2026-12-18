import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { PASSWORD, USERS } from './test-data';

test.describe('Product list', () => {
  let inventory: InventoryPage;

  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(USERS.standard, PASSWORD);
    inventory = new InventoryPage(page);
  });

  test('TC-07 shows 6 products', async () => {
    await expect(inventory.items).toHaveCount(6);
  });

  test('TC-08 sorts by price, low to high', async () => {
    await inventory.sortBy('lohi');
    const prices = await inventory.priceValues();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('TC-09 sorts by price, high to low', async () => {
    await inventory.sortBy('hilo');
    const prices = await inventory.priceValues();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('TC-10 sorts by name, Z to A', async () => {
    await inventory.sortBy('za');
    const names = await inventory.names.allTextContents();
    expect(names).toEqual([...names].sort().reverse());
  });
});
