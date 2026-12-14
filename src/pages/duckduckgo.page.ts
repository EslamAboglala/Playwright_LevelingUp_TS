import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

/** Fluent Page Object for DuckDuckGo home and search results interactions. */
export class DuckDuckGoPage extends BasePage {
  readonly logo: Locator;
  private readonly searchInput: Locator;

  constructor(page: Page, duckDuckGoUrl: string) {
    super(page, duckDuckGoUrl);
    this.logo = this.locator("svg[aria-label='DuckDuckGo']:visible").first();
    this.searchInput = this.locator("[name='q']");
  }

  async searchFor(searchQuery: string): Promise<this> {
    await this.searchInput.fill(searchQuery);
    await this.searchInput.press('Enter');
    return this;
  }

  resultLink(resultNumber: number): Locator {
    if (resultNumber < 1) {
      throw new Error('Result number must be positive');
    }
    return this.page.getByTestId('result-title-a').nth(resultNumber - 1);
  }
}
