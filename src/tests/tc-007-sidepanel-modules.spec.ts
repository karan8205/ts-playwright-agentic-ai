import { test, expect } from '../fixtures/auth.fixture';
import { DashboardPage } from '../pages/DashboardPage';

test('TC-007 sidepanel modules', async ({ page }) => {
  const dashboard = new DashboardPage(page);
  for (const name of ['Admin', 'PIM', 'Leave', 'Time', 'Recruitment', 'My Info', 'Performance', 'Dashboard', 'Directory', 'Maintenance', 'Claim', 'Buzz']) {
    await expect(dashboard.module(name)).toBeVisible();
  }
});
