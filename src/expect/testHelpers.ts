import { test, TestInfo } from '@playwright/test';

export type TestCategory = 'smoke' | 'regression' | 'integration' | 'e2e';

export interface TestConfig {
  category?: TestCategory;
  severity?: 'critical' | 'high' | 'medium' | 'low';
  description?: string;
}

export function customTest(_config?: TestConfig) {
  return test.extend<{ testInfo: TestInfo }>({
    testInfo: async ({ page: _page }, use, testInfo) => {
      await use(testInfo);
    }
  });
}

export async function takeScreenshotOnFailure(
  page: import('@playwright/test').Page,
  testInfo: TestInfo
): Promise<void> {
  if (testInfo.status === 'failed') {
    const screenshot = await page.screenshot();
    testInfo.attachments.push({
      name: 'screenshot',
      body: screenshot,
      contentType: 'image/png'
    });
  }
}

export async function logTestStart(testInfo: TestInfo): Promise<void> {
  console.log(`Starting test: ${testInfo.title}`);
  console.log(`Test file: ${testInfo.file}`);
  console.log(`Test line: ${testInfo.line}`);
}

export async function logTestEnd(testInfo: TestInfo): Promise<void> {
  console.log(`Test ended: ${testInfo.title}`);
  console.log(`Status: ${testInfo.status}`);
  if (testInfo.status === 'failed') {
    console.log(`Error: ${testInfo.error?.message}`);
  }
}
