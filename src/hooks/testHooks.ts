import { Page, TestInfo } from '@playwright/test';

export class TestHooks {
  private page: Page;
  private testInfo: TestInfo;

  constructor(page: Page, testInfo: TestInfo) {
    this.page = page;
    this.testInfo = testInfo;
  }

  async beforeEach(): Promise<void> {
    console.log(`Starting test: ${this.testInfo.title}`);
    await this.page.goto('/');
  }

  async afterEach(): Promise<void> {
    console.log(`Completed test: ${this.testInfo.title}`);
    
    if (this.testInfo.status === 'failed') {
      const screenshot = await this.page.screenshot();
      await this.testInfo.attach('screenshot', {
        body: screenshot,
        contentType: 'image/png'
      });
    }
  }

  async afterAll(): Promise<void> {
    await this.page.context().clearCookies();
    await this.page.close();
  }

  async takeScreenshot(name: string): Promise<void> {
    const screenshot = await this.page.screenshot();
    await this.testInfo.attach(name, {
      body: screenshot,
      contentType: 'image/png'
    });
  }

  async log(message: string): Promise<void> {
    console.log(`[${this.testInfo.title}] ${message}`);
  }

  async logError(error: Error): Promise<void> {
    console.error(`[${this.testInfo.title}] ERROR: ${error.message}`);
    await this.takeScreenshot('error-screenshot');
  }
}
