import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

/** Fluent Page Object for the-internet checkboxes demo page. */
export class CheckboxesPage extends BasePage {
  readonly firstCheckbox: Locator;
  readonly secondCheckbox: Locator;

  constructor(page: Page, checkboxesUrl: string) {
    super(page, checkboxesUrl);
    const checkboxes = this.locator("#checkboxes input[type='checkbox']");
    this.firstCheckbox = checkboxes.nth(0);
    this.secondCheckbox = checkboxes.nth(1);
  }

  async checkFirstCheckbox(): Promise<this> {
    await this.firstCheckbox.check();
    return this;
  }
}
