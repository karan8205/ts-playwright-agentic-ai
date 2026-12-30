import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('TC-004 required login fields', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login('', '');
  await expect(login.requiredErrors.first()).toBeVisible();
  await expect(login.requiredErrors.nth(1)).toBeVisible();
});
