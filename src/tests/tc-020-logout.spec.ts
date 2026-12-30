import { test, expect } from '../fixtures/auth.fixture';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';

test('TC-020 logout', async ({ page }) => {
  const dashboard = new DashboardPage(page);
  await dashboard.open();
  await dashboard.logoutUser();
  await expect(page).toHaveURL(/auth\/login/);
  await expect(new LoginPage(page).loginButton).toBeVisible();
});
