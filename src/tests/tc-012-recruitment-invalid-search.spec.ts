import { test, expect } from '../fixtures/auth.fixture';
import { RecruitmentPage } from '../pages/RecruitmentPage';
import { invalidSearch } from '../utils/test-data';

test('TC-012 Recruitment invalid candidate search', async ({ page }) => {
  const recruitment = new RecruitmentPage(page);
  await recruitment.open();
  await recruitment.candidateName.fill(invalidSearch);
  await recruitment.search.click();
  await expect(page.getByText('Invalid').first()).toBeVisible();
});
