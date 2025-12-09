import { test, expect } from '@playwright/test';
import LoginPage from '../../pages/LoginPage';

test('valid login', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory/);
});

test('invalid login shows error', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('wrong', 'wrong');
  await expect(login.errorMessage()).toContainText('Username and password do not match');
});
