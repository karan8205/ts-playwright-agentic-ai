import { test, expect } from '@playwright/test';
import { environment, assertEnvironment } from '../config/environment';
import { LoginPage } from '../pages/LoginPage';

test('TC-001 valid login', async ({ page }) => {
  assertEnvironment();
  const login = new LoginPage(page);
  await login.open();
  await login.login(environment.username, environment.password);
  await expect(page).toHaveURL(/dashboard\/index/);
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});
