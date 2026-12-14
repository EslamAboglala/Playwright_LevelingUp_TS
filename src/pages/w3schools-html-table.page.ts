import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

/** Fluent Page Object for the W3Schools HTML tables page. */
export class W3SchoolsHtmlTablePage extends BasePage {
  readonly ernstHandelCountryCell: Locator;

  constructor(page: Page, pageUrl: string) {
    super(page, pageUrl);
    this.ernstHandelCountryCell = this.locator('#customers tr', { hasText: 'Ernst Handel' }).locator('td').nth(2);
  }
}
