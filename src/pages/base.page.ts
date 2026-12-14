import type { Locator, Page } from '@playwright/test';

/** Base class for fluent Playwright Page Objects. */
export abstract class BasePage {
  protected constructor(
    readonly page: Page,
    private readonly pageUrl: string,
  ) {
    if (!pageUrl.trim()) {
      throw new Error('Page URL must not be blank');
    }
  }

  async open(): Promise<this> {
    await this.page.goto(this.pageUrl);
    return this;
  }

  protected locator(selector: string, options?: Parameters<Page['locator']>[1]): Locator {
    return this.page.locator(selector, options);
  }
}
