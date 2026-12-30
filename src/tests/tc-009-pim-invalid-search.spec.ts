import { test, expect } from '../fixtures/auth.fixture';
import { PimPage } from '../pages/PimPage';
import { invalidSearch } from '../utils/test-data';

test('TC-009 PIM invalid employee search', async ({ page }) => {
  const pim = new PimPage(page);
  await pim.open();
  await pim.employeeName.fill(invalidSearch);
  await pim.search.click();
  await expect.poll(async () => await pim.noRecords.isVisible()).toBe(true);
});
