import { Page } from '@playwright/test';

export class BasePage {
  constructor(protected readonly page: Page) {}

  async goto(path: string): Promise<void> {
    await this.page.goto(path);
  }

  async currentUrlContains(value: string): Promise<boolean> {
    return this.page.url().includes(value);
  }
}
