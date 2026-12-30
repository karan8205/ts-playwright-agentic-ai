import { test, expect } from '../fixtures/auth.fixture';
import { MyInfoPage } from '../pages/MyInfoPage';

test('TC-015 My Info personal details', async ({ page }) => {
  const myInfo = new MyInfoPage(page);
  await myInfo.open();
  await expect(myInfo.personalDetails).toBeVisible();
  await expect(myInfo.employeeName).toBeVisible();
});
