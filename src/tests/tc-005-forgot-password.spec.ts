import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('TC-005 forgot password navigation', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.forgotPassword.click();
  await expect(page.getByRole('heading', { name: 'Reset Password' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();
});
