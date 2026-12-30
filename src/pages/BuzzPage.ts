import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class BuzzPage extends BasePage {
  readonly heading: Locator;
  readonly posts: Locator;
  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Buzz' });
    this.posts = page.locator('.orangehrm-buzz-post');
  }
  async open(): Promise<void> {
    await this.goto('/web/index.php/buzz/viewBuzz');
  }
}
