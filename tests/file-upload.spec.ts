import path from 'node:path';
import { getVariable } from '../src/config/test-variables';
import { expect, test } from '../src/fixtures/pages.fixture';

test('should upload image successfully', async ({ fileUploadPage }) => {
  const imagePath = getVariable('uploadImageResourcePath');
  await fileUploadPage.open();
  await fileUploadPage.uploadFile(imagePath);

  await expect(fileUploadPage.successHeading).toHaveText('File Uploaded!');
  await expect(fileUploadPage.uploadedFileName).toHaveText(path.basename(imagePath));
});
