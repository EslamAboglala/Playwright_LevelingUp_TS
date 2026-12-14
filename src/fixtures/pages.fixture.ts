import { test as base } from '@playwright/test';
import { getVariable } from '../config/test-variables';
import { CheckboxesPage } from '../pages/checkboxes.page';
import { DuckDuckGoPage } from '../pages/duckduckgo.page';
import { FileUploadPage } from '../pages/file-upload.page';
import { JQueryUiDroppablePage } from '../pages/jquery-ui-droppable.page';
import { W3SchoolsHtmlTablePage } from '../pages/w3schools-html-table.page';

type PageFixtures = {
  checkboxesPage: CheckboxesPage;
  duckDuckGoPage: DuckDuckGoPage;
  fileUploadPage: FileUploadPage;
  droppablePage: JQueryUiDroppablePage;
  w3SchoolsTablePage: W3SchoolsHtmlTablePage;
};

/** Extends Playwright's base test with lazily constructed, typed Page Object fixtures. */
export const test = base.extend<PageFixtures>({
  checkboxesPage: async ({ page }, use) => {
    await use(new CheckboxesPage(page, getVariable('checkboxesUrl')));
  },
  duckDuckGoPage: async ({ page }, use) => {
    await use(new DuckDuckGoPage(page, getVariable('duckDuckGoUrl')));
  },
  fileUploadPage: async ({ page }, use) => {
    await use(new FileUploadPage(page, getVariable('fileUploadUrl')));
  },
  droppablePage: async ({ page }, use) => {
    await use(new JQueryUiDroppablePage(page, getVariable('jQueryUiDroppableUrl')));
  },
  w3SchoolsTablePage: async ({ page }, use) => {
    await use(new W3SchoolsHtmlTablePage(page, getVariable('w3SchoolsHtmlTableUrl')));
  },
});

export { expect } from '@playwright/test';
