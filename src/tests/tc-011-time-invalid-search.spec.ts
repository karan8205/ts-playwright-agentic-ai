import { test, expect } from '../fixtures/auth.fixture';
import { TimePage } from '../pages/TimePage';
import { invalidSearch } from '../utils/test-data';

test('TC-011 Time invalid employee timesheet', async ({ page }) => {
  const time = new TimePage(page);
  await time.open();
  await time.employeeName.fill(invalidSearch);
  await time.view.click();
  await expect.poll(async () => await page.getByText(/Invalid|No Records/i).isVisible()).toBe(true);
});
