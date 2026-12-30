import { test, expect } from '../fixtures/auth.fixture';
import { AdminPage } from '../pages/AdminPage';
import { invalidUsername } from '../utils/test-data';

test('TC-008 Admin invalid username search', async ({ page }) => {
  const admin = new AdminPage(page);
  await admin.open();
  await admin.username.fill(invalidUsername);
  await admin.search.click();
  await expect.poll(async () => await admin.noRecords.isVisible()).toBe(true);
});
