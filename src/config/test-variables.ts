import rawVariables from '../resources/test-variables.json';

export type TestVariableKey = keyof typeof rawVariables;

/**
 * Returns a non-blank string variable from {@code src/resources/test-variables.json}.
 */
export function getVariable(key: TestVariableKey): string {
  return readVariable(rawVariables, key);
}

export function readVariable(source: Record<string, unknown>, key: string): string {
  const value = source[key];
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`Missing or blank variable in test-variables.json: ${key}`);
  }
  return value.trim();
}
