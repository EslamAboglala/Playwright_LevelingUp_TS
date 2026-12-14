import { expect, test } from '@playwright/test';
import { getVariable, readVariable } from '../src/config/test-variables';

test.describe('test-variables.json configuration', () => {
  test('should load configured URLs and asset path', () => {
    expect(getVariable('duckDuckGoUrl')).toBe('https://duckduckgo.com/');
    expect(getVariable('uploadImageResourcePath')).toBe('src/resources/images/upload-test.png');
  });

  test('should reject missing or blank variable keys', () => {
    expect(() => readVariable({ emptyKey: '   ' }, 'emptyKey')).toThrow();
    expect(() => readVariable({}, 'missingKey')).toThrow();
  });
});
