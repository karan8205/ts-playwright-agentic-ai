import { test, expect } from '../fixtures/auth.fixture';
import { DashboardPage } from '../pages/DashboardPage';

test('TC-019 sidepanel search filter', async ({ page }) => {
  const dashboard = new DashboardPage(page);
  await dashboard.open();
  await dashboard.sidepanelSearch.fill('PIM');
  await expect(dashboard.module('PIM')).toBeVisible();
  await expect(dashboard.module('Admin')).toBeHidden();
});
