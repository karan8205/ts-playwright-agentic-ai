import { test, expect } from '../fixtures/auth.fixture';
import { ClaimPage } from '../pages/ClaimPage';

test('TC-016 Claim required field validation', async ({ page }) => {
  const claim = new ClaimPage(page);
  await claim.open();
  await claim.assignClaim.click();
  await claim.submit.click();
  await expect(claim.requiredErrors.first()).toBeVisible();
});
