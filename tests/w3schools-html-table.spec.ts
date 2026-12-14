import { expect, test } from '../src/fixtures/pages.fixture';

test('should show Austria as country for Ernst Handel', async ({ w3SchoolsTablePage }) => {
  await w3SchoolsTablePage.open();

  await expect(w3SchoolsTablePage.ernstHandelCountryCell).toHaveText('Austria');
});
