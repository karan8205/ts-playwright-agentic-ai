import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AdminPage extends BasePage {
  readonly username: Locator;
  readonly search: Locator;
  readonly noRecords: Locator;
  constructor(page: Page) {
    super(page);
    this.username = page.locator('.oxd-form-row').filter({ hasText: 'Username' }).locator('input').first();
    this.search = page.getByRole('button', { name: 'Search' });
    this.noRecords = page.getByText('No Records Found').first();
  }
  async open(): Promise<void> {
    await this.goto('/web/index.php/admin/viewSystemUsers');
  }
}
