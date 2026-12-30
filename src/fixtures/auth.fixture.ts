import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { assertEnvironment, environment } from '../config/environment';

export const test = base.extend({
  page: async ({ page }, use) => {
    assertEnvironment();
    const login = new LoginPage(page);
    await login.open();
    await login.login(environment.username, environment.password);
    await expect(page).toHaveURL(/dashboard\/index/);
    await use(page);
  },
});

export { expect };
