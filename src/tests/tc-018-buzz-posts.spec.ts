import { test, expect } from '../fixtures/auth.fixture';
import { BuzzPage } from '../pages/BuzzPage';

test('TC-018 Buzz latest posts', async ({ page }) => {
  const buzz = new BuzzPage(page);
  await buzz.open();
  await expect(buzz.heading).toBeVisible();
  await expect(buzz.posts.first()).toBeVisible();
});
