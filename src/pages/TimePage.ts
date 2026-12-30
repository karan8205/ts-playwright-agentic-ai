import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class TimePage extends BasePage {
  readonly employeeName: Locator;
  readonly view: Locator;
  constructor(page: Page) {
    super(page);
    this.employeeName = page.getByPlaceholder('Type for hints...');
    this.view = page.getByRole('button', { name: 'View' });
  }
  async open(): Promise<void> {
    await this.goto('/web/index.php/time/viewEmployeeTimesheet');
  }
}
