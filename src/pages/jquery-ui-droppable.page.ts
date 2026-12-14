import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

/** Fluent Page Object for the jQuery UI droppable demo page. */
export class JQueryUiDroppablePage extends BasePage {
  readonly draggable: Locator;
  readonly dropTarget: Locator;

  constructor(page: Page, pageUrl: string) {
    super(page, pageUrl);
    this.draggable = this.locator('#draggable');
    this.dropTarget = this.locator('#droppable');
  }

  async dragItemToTarget(): Promise<this> {
    await this.draggable.dragTo(this.dropTarget);
    return this;
  }
}
