import { test, expect } from '../fixtures/auth.fixture';

test('TC-006 dashboard widgets', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await expect(page.getByText('Time at Work')).toBeVisible();
  await expect(page.getByText('My Actions')).toBeVisible();
  await expect(page.getByText('Quick Launch')).toBeVisible();
  await expect(page.getByText('Buzz Latest Posts')).toBeVisible();
});
