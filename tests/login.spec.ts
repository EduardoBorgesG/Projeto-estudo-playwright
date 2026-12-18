import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { PASSWORD, USERS } from './test-data';

test.describe('Login', () => {
  let login: LoginPage;

  test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    await login.goto();
  });

  test('TC-01 valid user logs in and sees the product list', async ({ page }) => {
    await login.login(USERS.standard, PASSWORD);
    await new InventoryPage(page).expectLoaded();
  });

  test('TC-02 locked out user cannot log in', async () => {
    await login.login(USERS.lockedOut, PASSWORD);
    await login.expectError('Epic sadface: Sorry, this user has been locked out.');
  });

  // Data-driven test: the same steps run for each row of input data.
  const invalidCases = [
    { id: 'TC-03', user: '', pass: '', message: 'Epic sadface: Username is required' },
    { id: 'TC-04', user: USERS.standard, pass: '', message: 'Epic sadface: Password is required' },
    {
      id: 'TC-05',
      user: USERS.standard,
      pass: 'wrong_password',
      message: 'Epic sadface: Username and password do not match any user in this service',
    },
  ];

  for (const c of invalidCases) {
    test(`${c.id} shows "${c.message}"`, async () => {
      await login.login(c.user, c.pass);
      await login.expectError(c.message);
    });
  }

  test('TC-06 product page cannot be opened without logging in', async ({ page }) => {
    await page.goto('/inventory.html');
    await login.expectError(
      "Epic sadface: You can only access '/inventory.html' when you are logged in.",
    );
  });
});
