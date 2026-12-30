import { test, expect } from '@playwright/test';
import { environment } from '../config/environment';
import { LoginPage } from '../pages/LoginPage';
import { invalidUsername } from '../utils/test-data';

test('TC-002 invalid username', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login(invalidUsername, environment.password);
  await expect(login.invalidCredentials).toBeVisible();
  await expect(page).not.toHaveURL(/dashboard\/index/);
});
