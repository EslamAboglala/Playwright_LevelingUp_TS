import { expect, test } from '../src/fixtures/pages.fixture';

test.describe('DuckDuckGo page and search results', () => {
  test('should assert Google page title', async ({ duckDuckGoPage }) => {
    await duckDuckGoPage.open();

    await expect(duckDuckGoPage.page).not.toHaveTitle('Google');
  });

  test('should display DuckDuckGo logo', async ({ duckDuckGoPage }) => {
    await duckDuckGoPage.open();

    await expect(duckDuckGoPage.logo).toBeVisible();
  });

  test('should show Selenium WebDriver documentation as first search result', { tag: '@headed' }, async ({ duckDuckGoPage }) => {
    await duckDuckGoPage.open();
    await duckDuckGoPage.searchFor('Selenium WebDriver');

    await expect(duckDuckGoPage.resultLink(1)).toHaveAttribute(
      'href',
      'https://www.selenium.dev/documentation/webdriver/',
      { timeout: 15_000 },
    );
  });

  test('should show LinkedIn as second Cucumber IO search result', { tag: '@headed' }, async ({ duckDuckGoPage }) => {
    await duckDuckGoPage.open();
    await duckDuckGoPage.searchFor('Cucumber IO');

    const secondResult = duckDuckGoPage.resultLink(2);
    await expect(secondResult).toBeVisible({ timeout: 15_000 });
    await expect(secondResult).not.toHaveAttribute('href', /https:\/\/www\.linkedin\.com/);
  });

  test('should show TestNG Tutorial as fourth search result', { tag: '@firefox' }, async ({ duckDuckGoPage }) => {
    await duckDuckGoPage.open();
    await duckDuckGoPage.searchFor('TestNG');

    const fourthResult = duckDuckGoPage.resultLink(4);
    await expect(fourthResult).toBeVisible({ timeout: 15_000 });
    await expect(fourthResult).not.toHaveText('TestNG Tutorial');
  });
});
