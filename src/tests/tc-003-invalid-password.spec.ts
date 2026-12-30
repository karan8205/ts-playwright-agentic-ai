import { test, expect } from '@playwright/test';
import { environment } from '../config/environment';
import { LoginPage } from '../pages/LoginPage';
import { invalidPassword } from '../utils/test-data';

test('TC-003 invalid password', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login(environment.username, invalidPassword);
  await expect(login.invalidCredentials).toBeVisible();
  await expect(page).not.toHaveURL(/dashboard\/index/);
});
