import { Page, expect } from '@playwright/test';

export class Helpers {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async waitForElementToBeVisible(selector: string, timeout: number = 10000): Promise<void> {
    await this.page.locator(selector).waitFor({ state: 'visible', timeout });
  }

  async waitForElementToBeHidden(selector: string, timeout: number = 10000): Promise<void> {
    await this.page.locator(selector).waitFor({ state: 'hidden', timeout });
  }

  async waitForElementToBeClickable(selector: string, timeout: number = 10000): Promise<void> {
    const element = this.page.locator(selector);
    await element.waitFor({ state: 'visible', timeout });
    await element.waitFor({ state: 'attached', timeout });
  }

  async scrollToElement(selector: string): Promise<void> {
    await this.page.locator(selector).scrollIntoViewIfNeeded();
  }

  async scrollToTop(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, 0));
  }

  async scrollToBottom(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  async getElementText(selector: string): Promise<string> {
    return (await this.page.locator(selector).textContent()) || '';
  }

  async getElementAttribute(selector: string, attribute: string): Promise<string | null> {
    return await this.page.locator(selector).getAttribute(attribute);
  }

  async getElementCount(selector: string): Promise<number> {
    return await this.page.locator(selector).count();
  }

  async isElementVisible(selector: string): Promise<boolean> {
    return await this.page.locator(selector).isVisible();
  }

  async isElementEnabled(selector: string): Promise<boolean> {
    return await this.page.locator(selector).isEnabled();
  }

  async isElementChecked(selector: string): Promise<boolean> {
    return await this.page.locator(selector).isChecked();
  }

  async clickElement(selector: string): Promise<void> {
    await this.page.locator(selector).click();
  }

  async fillInput(selector: string, value: string): Promise<void> {
    await this.page.locator(selector).fill(value);
  }

  async clearInput(selector: string): Promise<void> {
    await this.page.locator(selector).clear();
  }

  async selectDropdown(selector: string, value: string): Promise<void> {
    await this.page.locator(selector).selectOption(value);
  }

  async checkCheckbox(selector: string): Promise<void> {
    const checkbox = this.page.locator(selector);
    if (!(await checkbox.isChecked())) {
      await checkbox.check();
    }
  }

  async uncheckCheckbox(selector: string): Promise<void> {
    const checkbox = this.page.locator(selector);
    if (await checkbox.isChecked()) {
      await checkbox.uncheck();
    }
  }

  async hover(selector: string): Promise<void> {
    await this.page.locator(selector).hover();
  }

  async doubleClick(selector: string): Promise<void> {
    await this.page.locator(selector).dblclick();
  }

  async rightClick(selector: string): Promise<void> {
    await this.page.locator(selector).click({ button: 'right' });
  }

  async pressKey(key: string): Promise<void> {
    await this.page.keyboard.press(key);
  }

  async typeText(text: string, delay?: number): Promise<void> {
    await this.page.keyboard.type(text, { delay });
  }

  async uploadFile(selector: string, filePath: string): Promise<void> {
    await this.page.locator(selector).setInputFiles(filePath);
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  async reload(): Promise<void> {
    await this.page.reload({ waitUntil: 'networkidle' });
  }

  async goBack(): Promise<void> {
    await this.page.goBack();
  }

  async goForward(): Promise<void> {
    await this.page.goForward();
  }

  async takeScreenshot(name?: string): Promise<void> {
    await this.page.screenshot({
      fullPage: true,
      path: name || `screenshot-${Date.now()}.png`
    });
  }

  async setViewportSize(width: number, height: number): Promise<void> {
    await this.page.setViewportSize({ width, height });
  }

  async getViewportSize(): Promise<{ width: number; height: number }> {
    return this.page.viewportSize() || { width: 0, height: 0 };
  }

  async waitForNavigation(callback: () => Promise<void>, timeout?: number): Promise<void> {
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: 'networkidle', timeout }),
      callback()
    ]);
  }

  async waitForUrl(url: string | RegExp, timeout?: number): Promise<void> {
    await this.page.waitForURL(url, { timeout });
  }

  async waitForLoadState(state: 'load' | 'domcontentloaded' | 'networkidle'): Promise<void> {
    await this.page.waitForLoadState(state);
  }

  async getCookies(): Promise<Array<{ name: string; value: string }>> {
    const cookies = await this.page.context().cookies();
    return cookies.map((c) => ({ name: c.name, value: c.value }));
  }

  async setCookie(name: string, value: string, options?: { domain?: string; path?: string }): Promise<void> {
    await this.page.context().addCookies([
      {
        name,
        value,
        domain: options?.domain || 'localhost',
        path: options?.path || '/'
      }
    ]);
  }

  async deleteCookie(name: string): Promise<void> {
    const cookies = await this.page.context().cookies();
    const matchingCookies = cookies.filter((cookie) => cookie.name === name);

    if (matchingCookies.length === 0) {
      return;
    }

    await this.page.context().addCookies(
      matchingCookies.map((cookie) => ({
        ...cookie,
        expires: 0
      }))
    );
  }

  async clearCookies(): Promise<void> {
    await this.page.context().clearCookies();
  }

  async getLocalStorage(key: string): Promise<string | null> {
    return await this.page.evaluate((k) => localStorage.getItem(k), key);
  }

  async setLocalStorage(key: string, value: string): Promise<void> {
    await this.page.evaluate(
      ({ k, v }) => localStorage.setItem(k, v),
      { k: key, v: value }
    );
  }

  async removeLocalStorage(key: string): Promise<void> {
    await this.page.evaluate((k) => localStorage.removeItem(k), key);
  }

  async clearLocalStorage(): Promise<void> {
    await this.page.evaluate(() => localStorage.clear());
  }

  async getSessionStorage(key: string): Promise<string | null> {
    return await this.page.evaluate((k) => sessionStorage.getItem(k), key);
  }

  async setSessionStorage(key: string, value: string): Promise<void> {
    await this.page.evaluate(
      ({ k, v }) => sessionStorage.setItem(k, v),
      { k: key, v: value }
    );
  }

  async removeSessionStorage(key: string): Promise<void> {
    await this.page.evaluate((k) => sessionStorage.removeItem(k), key);
  }

  async clearSessionStorage(): Promise<void> {
    await this.page.evaluate(() => sessionStorage.clear());
  }

  async executeScript(script: string, ...args: unknown[]): Promise<unknown> {
    return await this.page.evaluate(script, ...args);
  }

  async getComputedStyle(selector: string, property: string): Promise<string> {
    return await this.page.evaluate(
      (args) => {
        const element = document.querySelector(args.selector) as HTMLElement;
        return window.getComputedStyle(element).getPropertyValue(args.property);
      },
      { selector, property }
    );
  }

  async getElementPosition(selector: string): Promise<{ x: number; y: number }> {
    return await this.page.evaluate((sel) => {
      const element = document.querySelector(sel) as HTMLElement;
      const rect = element.getBoundingClientRect();
      return { x: rect.left, y: rect.top };
    }, selector);
  }

  async dragAndDrop(source: string, target: string): Promise<void> {
    await this.page.locator(source).dragTo(this.page.locator(target));
  }

  async simulateTyping(selector: string, text: string, speed: number = 100): Promise<void> {
    await this.page.locator(selector).click();
    await this.page.keyboard.type(text, { delay: speed });
  }

  async waitForNetworkIdle(timeout?: number): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout });
  }

  async pause(milliseconds: number): Promise<void> {
    await this.page.waitForTimeout(milliseconds);
  }

  async retry<T>(fn: () => Promise<T>, retries: number = 3, delay: number = 1000): Promise<T> {
    let lastError: Error | undefined;
    
    for (let i = 0; i < retries; i++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error as Error;
        if (i < retries - 1) {
          await this.pause(delay);
        }
      }
    }
    
    throw lastError;
  }

  async assertText(selector: string, expectedText: string): Promise<void> {
    await expect(this.page.locator(selector)).toHaveText(expectedText);
  }

  async assertContainsText(selector: string, expectedText: string): Promise<void> {
    await expect(this.page.locator(selector)).toContainText(expectedText);
  }

  async assertValue(selector: string, expectedValue: string): Promise<void> {
    await expect(this.page.locator(selector)).toHaveValue(expectedValue);
  }

  async assertVisible(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).toBeVisible();
  }

  async assertHidden(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).toBeHidden();
  }

  async assertEnabled(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).toBeEnabled();
  }

  async assertDisabled(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).toBeDisabled();
  }

  async assertChecked(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).toBeChecked();
  }

  async assertURL(url: string | RegExp): Promise<void> {
    await expect(this.page).toHaveURL(url);
  }

  async assertTitle(title: string | RegExp): Promise<void> {
    await expect(this.page).toHaveTitle(title);
  }

  async assertCount(selector: string, expectedCount: number): Promise<void> {
    const count = await this.getElementCount(selector);
    expect(count).toBe(expectedCount);
  }

  formatPrice(price: number, currency: string = '$'): string {
    return `${currency}${price.toFixed(2)}`;
  }

  parsePrice(priceString: string): number {
    return parseFloat(priceString.replace(/[^0-9.-]+/g, ''));
  }

  formatDate(date: Date, _format: string = 'MM/DD/YYYY'): string {
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    };
    return date.toLocaleDateString('en-US', options);
  }

  generateRandomNumber(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  generateRandomString(length: number): string {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  isValidPhone(phone: string): boolean {
    const phoneRegex = /^[\d\s+()-]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
  }

  isValidCreditCard(cardNumber: string): boolean {
    const cleaned = cardNumber.replace(/\D/g, '');
    if (cleaned.length < 13 || cleaned.length > 19) return false;
    
    let sum = 0;
    let isEven = false;
    
    for (let i = cleaned.length - 1; i >= 0; i--) {
      let digit = parseInt(cleaned.charAt(i), 10);
      
      if (isEven) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      
      sum += digit;
      isEven = !isEven;
    }
    
    return sum % 10 === 0;
  }

  capitalizeFirstLetter(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  truncateString(str: string, maxLength: number): string {
    if (str.length <= maxLength) return str;
    return str.substring(0, maxLength - 3) + '...';
  }

  removeSpecialCharacters(str: string): string {
    return str.replace(/[^a-zA-Z0-9]/g, '');
  }

  slugify(str: string): string {
    return str
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
}

export const helpers = {
  sleep: (ms: number) => new Promise((resolve) => setTimeout(resolve, ms)),
  
  retry: async <T>(fn: () => Promise<T>, retries: number = 3, delay: number = 1000): Promise<T> => {
    let lastError: Error | undefined;
    
    for (let i = 0; i < retries; i++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error as Error;
        if (i < retries - 1) {
          await helpers.sleep(delay);
        }
      }
    }
    
    throw lastError;
  },
  
  generateRandomEmail: () => `test${Date.now()}@example.com`,
  
  generateRandomPassword: () => `Pass${Date.now()}!`,
  
  waitForCondition: async (condition: () => boolean, timeout: number = 5000, interval: number = 100): Promise<void> => {
    const startTime = Date.now();
    while (!condition()) {
      if (Date.now() - startTime > timeout) {
        throw new Error('Condition not met within timeout');
      }
      await helpers.sleep(interval);
    }
  }
};
