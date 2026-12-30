import { test, expect } from '../fixtures/auth.fixture';
import { MaintenancePage } from '../pages/MaintenancePage';

test('TC-017 Maintenance password prompt', async ({ page }) => {
  const maintenance = new MaintenancePage(page);
  await maintenance.open();
  await expect(maintenance.password).toBeVisible();
  await expect(maintenance.confirm).toBeVisible();
});
