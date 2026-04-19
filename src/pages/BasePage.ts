import { Page, Locator, expect } from '@playwright/test';

export class BasePage {
  protected page: Page;
  protected readonly baseURL: string;

  constructor(page: Page) {
    this.page = page;
    this.baseURL = process.env.BASE_URL || 'https://www.saucedemo.com';
  }

  async navigateTo(path: string = ''): Promise<void> {
    await this.page.goto(`${this.baseURL}${path}`, { waitUntil: 'networkidle' });
  }

  async getByRole(role: 'button' | 'link' | 'textbox' | 'checkbox' | 'radio' | 'combobox' | 'listbox' | 'menuitem' | 'menu', options?: { name?: string | RegExp; exact?: boolean }): Promise<Locator> {
    return this.page.getByRole(role, options);
  }

  async getByText(text: string | RegExp, options?: { exact?: boolean; ignoreCase?: boolean }): Promise<Locator> {
    return this.page.getByText(text, options);
  }

  async getByLabel(label: string | RegExp, options?: { exact?: boolean }): Promise<Locator> {
    return this.page.getByLabel(label, options);
  }

  async getByPlaceholder(placeholder: string | RegExp): Promise<Locator> {
    return this.page.getByPlaceholder(placeholder);
  }

  async waitForSelector(selector: string, options?: { state?: 'attached' | 'detached' | 'visible' | 'hidden'; timeout?: number }): Promise<void> {
    await this.page.locator(selector).waitFor({
      state: options?.state || 'visible',
      timeout: options?.timeout || 30000
    });
  }

  async click(selector: string, options?: { force?: boolean; button?: 'left' | 'right' | 'middle'; clickCount?: number; delay?: number }): Promise<void> {
    await this.page.click(selector, options);
  }

  async fill(selector: string, value: string): Promise<void> {
    await this.page.fill(selector, value);
  }

  async type(selector: string, text: string, options?: { delay?: number }): Promise<void> {
    await this.page.type(selector, text, options);
  }

  async selectOption(selector: string, value: string | string[]): Promise<void> {
    await this.page.selectOption(selector, value);
  }

  async getText(selector: string): Promise<string | null> {
    return await this.page.textContent(selector);
  }

  async getAttribute(selector: string, attribute: string): Promise<string | null> {
    return await this.page.getAttribute(selector, attribute);
  }

  async isVisible(selector: string): Promise<boolean> {
    return await this.page.isVisible(selector);
  }

  async isEnabled(selector: string): Promise<boolean> {
    return await this.page.isEnabled(selector);
  }

  async isChecked(selector: string): Promise<boolean> {
    return await this.page.isChecked(selector);
  }

  async getValue(selector: string): Promise<string | null> {
    return await this.page.inputValue(selector);
  }

  async hover(selector: string): Promise<void> {
    await this.page.hover(selector);
  }

  async scrollIntoViewIfNeeded(selector: string): Promise<void> {
    await this.page.locator(selector).scrollIntoViewIfNeeded();
  }

  async waitForLoadState(state: 'load' | 'domcontentloaded' | 'networkidle'): Promise<void> {
    await this.page.waitForLoadState(state);
  }

  async waitForURL(url: string | RegExp, options?: { timeout?: number }): Promise<void> {
    await this.page.waitForURL(url, options);
  }

  async takeScreenshot(name?: string): Promise<Buffer> {
    return await this.page.screenshot(name ? { fullPage: true, path: name } : { fullPage: true });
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

  protected async assertText(selector: string, expectedText: string): Promise<void> {
    await expect(this.page.locator(selector)).toHaveText(expectedText);
  }

  protected async assertContainsText(selector: string, expectedText: string): Promise<void> {
    await expect(this.page.locator(selector)).toContainText(expectedText);
  }

  protected async assertValue(selector: string, expectedValue: string): Promise<void> {
    await expect(this.page.locator(selector)).toHaveValue(expectedValue);
  }

  protected async assertVisible(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).toBeVisible();
  }

  protected async assertHidden(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).toBeHidden();
  }

  protected async assertEnabled(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).toBeEnabled();
  }

  protected async assertDisabled(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).toBeDisabled();
  }

  protected async assertChecked(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).toBeChecked();
  }

  protected async assertURL(url: string | RegExp): Promise<void> {
    await expect(this.page).toHaveURL(url);
  }

  protected async assertTitle(title: string | RegExp): Promise<void> {
    await expect(this.page).toHaveTitle(title);
  }

  async getAllText(selector: string): Promise<string[]> {
    return await this.page.locator(selector).allTextContents();
  }

  async count(selector: string): Promise<number> {
    return await this.page.locator(selector).count();
  }

  async press(key: 'Enter' | 'Tab' | 'Escape' | 'Backspace' | 'ArrowUp' | 'ArrowDown' | 'ArrowLeft' | 'ArrowRight'): Promise<void> {
    await this.page.keyboard.press(key);
  }

  async pressSequential(keys: string[]): Promise<void> {
    for (const key of keys) {
      await this.page.keyboard.press(key);
    }
  }

  async uploadFile(selector: string, filePath: string): Promise<void> {
    await this.page.setInputFiles(selector, filePath);
  }

  async clear(selector: string): Promise<void> {
    await this.page.locator(selector).clear();
  }

  async dragAndDrop(source: string, target: string): Promise<void> {
    await this.page.dragAndDrop(source, target);
  }

  async getElement(selector: string): Promise<Locator> {
    return this.page.locator(selector);
  }

  protected formatPrice(price: number): string {
    return `$${price.toFixed(2)}`;
  }

  protected parsePrice(priceString: string): number {
    return parseFloat(priceString.replace(/[^0-9.-]+/g, ''));
  }

  async executeScript(script: string, ...args: unknown[]): Promise<unknown> {
    return await this.page.evaluate(script, ...args);
  }

  async getCookie(name: string): Promise<string | null> {
    const cookies = await this.page.context().cookies();
    const cookie = cookies.find((c) => c.name === name);
    return cookie?.value || null;
  }

  async setCookie(name: string, value: string, options?: { domain?: string; path?: string; secure?: boolean; httpOnly?: boolean; sameSite?: 'Strict' | 'Lax' | 'None'; expires?: number }): Promise<void> {
    await this.page.context().addCookies([
      {
        name,
        value,
        domain: options?.domain || 'localhost',
        path: options?.path || '/',
        secure: options?.secure || false,
        httpOnly: options?.httpOnly || false,
        sameSite: options?.sameSite || 'Lax',
        expires: options?.expires || -1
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

  async setViewportSize(width: number, height: number): Promise<void> {
    await this.page.setViewportSize({ width, height });
  }
}
