import { Page, expect } from '@playwright/test';

export class CustomExpect {
  static async toBeVisible(page: Page, selector: string, timeout: number = 5000): Promise<void> {
    await expect(page.locator(selector)).toBeVisible({ timeout });
  }

  static async toBeHidden(page: Page, selector: string, timeout: number = 5000): Promise<void> {
    await expect(page.locator(selector)).toBeHidden({ timeout });
  }

  static async toHaveText(page: Page, selector: string, text: string | RegExp, timeout: number = 5000): Promise<void> {
    await expect(page.locator(selector)).toHaveText(text, { timeout });
  }

  static async toContainText(page: Page, selector: string, text: string, timeout: number = 5000): Promise<void> {
    await expect(page.locator(selector)).toContainText(text, { timeout });
  }

  static async toHaveValue(page: Page, selector: string, value: string | RegExp, timeout: number = 5000): Promise<void> {
    await expect(page.locator(selector)).toHaveValue(value, { timeout });
  }

  static async toBeEnabled(page: Page, selector: string, timeout: number = 5000): Promise<void> {
    await expect(page.locator(selector)).toBeEnabled({ timeout });
  }

  static async toBeDisabled(page: Page, selector: string, timeout: number = 5000): Promise<void> {
    await expect(page.locator(selector)).toBeDisabled({ timeout });
  }

  static async toBeChecked(page: Page, selector: string, timeout: number = 5000): Promise<void> {
    await expect(page.locator(selector)).toBeChecked({ timeout });
  }

  static async toHaveURL(page: Page, url: string | RegExp, timeout: number = 5000): Promise<void> {
    await expect(page).toHaveURL(url, { timeout });
  }

  static async toHaveTitle(page: Page, title: string | RegExp, timeout: number = 5000): Promise<void> {
    await expect(page).toHaveTitle(title, { timeout });
  }

  static async toBeEmpty(page: Page, selector: string, _timeout: number = 5000): Promise<void> {
    const locator = page.locator(selector);
    const text = await locator.textContent();
    expect(text?.trim()).toBe('');
  }

  static async notToBeVisible(page: Page, selector: string, timeout: number = 5000): Promise<void> {
    await expect(page.locator(selector)).not.toBeVisible({ timeout });
  }

  static async toHaveCount(page: Page, selector: string, count: number, timeout: number = 5000): Promise<void> {
    await expect(page.locator(selector)).toHaveCount(count, { timeout });
  }

  static async toHaveAttribute(page: Page, selector: string, attribute: string, value: string | RegExp, timeout: number = 5000): Promise<void> {
    await expect(page.locator(selector)).toHaveAttribute(attribute, value, { timeout });
  }

  static async toHaveClass(page: Page, selector: string, className: string | RegExp, timeout: number = 5000): Promise<void> {
    await expect(page.locator(selector)).toHaveClass(className, { timeout });
  }

  static async toBeGreaterThan(actual: number, expected: number): Promise<void> {
    expect(actual).toBeGreaterThan(expected);
  }

  static async toBeLessThan(actual: number, expected: number): Promise<void> {
    expect(actual).toBeLessThan(expected);
  }

  static async toBeBetween(actual: number, min: number, max: number): Promise<void> {
    expect(actual).toBeGreaterThanOrEqual(min);
    expect(actual).toBeLessThanOrEqual(max);
  }

  static async toContain(actual: string[], expected: string): Promise<void> {
    expect(actual).toContain(expected);
  }

  static async toEqual(actual: unknown, expected: unknown): Promise<void> {
    expect(actual).toEqual(expected);
  }

  static async toBeTruthy(actual: unknown): Promise<void> {
    expect(actual).toBeTruthy();
  }

  static async toBeFalsy(actual: unknown): Promise<void> {
    expect(actual).toBeFalsy();
  }
}
