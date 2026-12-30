import { test, expect } from '../fixtures/auth.fixture';
import { DirectoryPage } from '../pages/DirectoryPage';
import { invalidSearch } from '../utils/test-data';

test('TC-013 Directory invalid employee search', async ({ page }) => {
  const directory = new DirectoryPage(page);
  await directory.open();
  await directory.employeeName.fill(invalidSearch);
  await directory.search.click();
  await expect.poll(async () => await directory.noRecords.isVisible()).toBe(true);
});
