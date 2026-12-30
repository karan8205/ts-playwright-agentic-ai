import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ClaimPage extends BasePage {
  readonly assignClaim: Locator;
  readonly submit: Locator;
  readonly requiredErrors: Locator;
  constructor(page: Page) {
    super(page);
    this.assignClaim = page.getByRole('button', { name: 'Assign Claim' });
    this.submit = page.getByRole('button', { name: 'Create' });
    this.requiredErrors = page.getByText('Required');
  }
  async open(): Promise<void> {
    await this.goto('/web/index.php/claim/viewAssignClaim');
  }
}
