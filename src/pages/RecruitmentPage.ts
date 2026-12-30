import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RecruitmentPage extends BasePage {
  readonly candidateName: Locator;
  readonly search: Locator;
  readonly noRecords: Locator;
  constructor(page: Page) {
    super(page);
    this.candidateName = page.getByPlaceholder('Type for hints...');
    this.search = page.getByRole('button', { name: 'Search' });
    this.noRecords = page.getByText('No Records Found');
  }
  async open(): Promise<void> {
    await this.goto('/web/index.php/recruitment/viewCandidates');
  }
}
