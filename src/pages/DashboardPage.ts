import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  readonly heading: Locator;
  readonly sidepanelSearch: Locator;
  readonly profileMenu: Locator;
  readonly logout: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Dashboard', exact: true });
    this.sidepanelSearch = page.getByRole('textbox', { name: 'Search' });
    this.profileMenu = page.locator('.oxd-userdropdown-tab');
    this.logout = page.getByRole('menuitem', { name: 'Logout', exact: true });
  }

  async open(): Promise<void> {
    await this.goto('/web/index.php/dashboard/index');
  }

  module(name: string): Locator {
    return this.page.getByRole('link', { name, exact: true });
  }

  async logoutUser(): Promise<void> {
    await this.profileMenu.click();
    await this.logout.click();
  }
}
