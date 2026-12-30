import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class PimPage extends BasePage {
  readonly employeeName: Locator;
  readonly search: Locator;
  readonly noRecords: Locator;
  constructor(page: Page) {
    super(page);
    this.employeeName = page.getByPlaceholder('Type for hints...').first();
    this.search = page.getByRole('button', { name: 'Search' });
    this.noRecords = page.getByText('No Records Found').first();
  }
  async open(): Promise<void> {
    await this.goto('/web/index.php/pim/viewEmployeeList');
  }
}
