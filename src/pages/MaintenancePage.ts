import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class MaintenancePage extends BasePage {
  readonly password: Locator;
  readonly confirm: Locator;
  constructor(page: Page) {
    super(page);
    this.password = page.locator('.oxd-form-row').filter({ hasText: 'Password' }).locator('input').first();
    this.confirm = page.getByRole('button', { name: 'Confirm' });
  }
  async open(): Promise<void> {
    await this.goto('/web/index.php/maintenance/purgeEmployee');
  }
}
