import { expect, test } from '../src/fixtures/pages.fixture';

test('should change drop target text after dragging item', async ({ droppablePage }) => {
  await droppablePage.open();
  await droppablePage.dragItemToTarget();

  await expect(droppablePage.dropTarget).toHaveText('Dropped!');
});
