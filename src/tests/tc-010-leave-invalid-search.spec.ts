import { test, expect } from '../fixtures/auth.fixture';
import { LeavePage } from '../pages/LeavePage';
import { invalidSearch } from '../utils/test-data';

test('TC-010 Leave invalid employee filter', async ({ page }) => {
  const leave = new LeavePage(page);
  await leave.open();
  await leave.employeeName.fill(invalidSearch);
  await leave.search.click();
  await expect.poll(async () => await leave.noRecords.isVisible()).toBe(true);
});
