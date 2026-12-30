import { test, expect } from '../fixtures/auth.fixture';
import { PerformancePage } from '../pages/PerformancePage';
import { invalidSearch } from '../utils/test-data';

test('TC-014 Performance invalid employee review search', async ({ page }) => {
  const performance = new PerformancePage(page);
  await performance.open();
  await performance.employeeName.fill(invalidSearch);
  await performance.search.click();
  await expect.poll(async () => await performance.noRecords.isVisible()).toBe(true);
});
