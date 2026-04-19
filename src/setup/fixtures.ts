import { test as base, Page, BrowserContext } from '@playwright/test';
import { TestHooks } from '../hooks/testHooks';

type TestFixtures = {
  hooks: TestHooks;
  testHooks: TestHooks;
};

export const test = base.extend<TestFixtures>({
  hooks: async ({ page }, use, testInfo) => {
    const hooks = new TestHooks(page, testInfo);
    await hooks.beforeEach();
    await use(hooks);
    await hooks.afterEach();
  },
  testHooks: async ({ page }, use, testInfo) => {
    const hooks = new TestHooks(page, testInfo);
    await hooks.beforeEach();
    await use(hooks);
    await hooks.afterEach();
  }
});

export { expect } from '@playwright/test';
export type { Page, BrowserContext };
