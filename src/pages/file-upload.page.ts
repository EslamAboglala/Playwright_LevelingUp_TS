import { stat } from 'node:fs/promises';
import path from 'node:path';
import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

/** Fluent Page Object for the-internet file upload page. */
export class FileUploadPage extends BasePage {
  private readonly fileInput: Locator;
  private readonly uploadButton: Locator;
  readonly successHeading: Locator;
  readonly uploadedFileName: Locator;

  constructor(page: Page, fileUploadUrl: string) {
    super(page, fileUploadUrl);
    this.fileInput = this.locator('#file-upload');
    this.uploadButton = this.page.getByRole('button', { name: 'Upload' });
    this.successHeading = this.locator('#content .example h3');
    this.uploadedFileName = this.locator('#uploaded-files');
  }

  async uploadFile(filePath: string): Promise<this> {
    const resolvedPath = path.resolve(filePath);
    const fileStats = await stat(resolvedPath).catch(() => null);
    if (!fileStats?.isFile()) {
      throw new Error(`Upload file must exist: ${filePath}`);
    }
    await this.fileInput.setInputFiles(resolvedPath);
    await this.uploadButton.click();
    return this;
  }
}
