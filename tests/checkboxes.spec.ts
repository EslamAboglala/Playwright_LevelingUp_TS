import { expect, test } from '../src/fixtures/pages.fixture';

test('should check both checkboxes after selecting the first checkbox', async ({ checkboxesPage }) => {
  await checkboxesPage.open();
  await checkboxesPage.checkFirstCheckbox();

  await expect(checkboxesPage.firstCheckbox).toBeChecked();
  await expect(checkboxesPage.secondCheckbox).toBeChecked();
});
