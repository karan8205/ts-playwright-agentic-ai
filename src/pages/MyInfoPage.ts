import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class MyInfoPage extends BasePage {
  readonly personalDetails: Locator;
  readonly employeeName: Locator;
  constructor(page: Page) {
    super(page);
    this.personalDetails = page.getByRole('heading', { name: 'Personal Details' });
    this.employeeName = page.getByRole('textbox', { name: 'First Name' });
  }
  async open(): Promise<void> {
    await this.goto('/web/index.php/pim/viewPersonalDetails/empNumber/7');
  }
}
