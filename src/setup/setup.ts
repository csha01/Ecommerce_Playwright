import { Page } from '@playwright/test';
import { credentials } from '../utils/testData';

export async function setupPage(page: Page): Promise<void> {
  await page.goto('/');
  
  const usernameInput = page.locator('#user-name').first();
  const passwordInput = page.locator('#password').first();
  const loginButton = page.locator('#login-button').first();
  
  await usernameInput.fill(credentials.standard.username);
  await passwordInput.fill(credentials.standard.password);
  await loginButton.click();
  
  await page.waitForURL(/inventory/);
}

export async function setupAuthenticatedPage(page: Page): Promise<void> {
  await setupPage(page);
}

export async function setupGuestPage(page: Page): Promise<void> {
  await page.goto('/');
}

export async function setupCartWithProducts(page: Page, count: number = 1): Promise<void> {
  await setupPage(page);
  
  const addToCartButtons = page.locator('.btn_inventory, button:has-text("Add to cart")');
  const buttonCount = await addToCartButtons.count();
  
  const productsToAdd = Math.min(count, buttonCount);
  
  for (let i = 0; i < productsToAdd; i++) {
    await addToCartButtons.nth(i).click();
    await page.waitForTimeout(200);
  }
}

export async function clearCart(page: Page): Promise<void> {
  await page.goto('/cart/');
  
  const removeButtons = page.locator('.cart_item .btn_secondary, button:has-text("Remove")');
  const count = await removeButtons.count();
  
  for (let i = 0; i < count; i++) {
    await removeButtons.first().click();
    await page.waitForTimeout(300);
  }
}

export async function loginUser(
  page: Page,
  username: string = credentials.standard.username,
  password: string = credentials.standard.password
): Promise<void> {
  await page.goto('/');
  
  const usernameInput = page.locator('#user-name').first();
  const passwordInput = page.locator('#password').first();
  const loginButton = page.locator('#login-button').first();
  
  await usernameInput.fill(username);
  await passwordInput.fill(password);
  await loginButton.click();
  
  await page.waitForURL(/inventory/);
}

export async function logoutUser(page: Page): Promise<void> {
  const menuButton = page.locator('#react-burger-menu-btn').first();
  await menuButton.click();
  
  const logoutButton = page.locator('#logout_sidebar_link').first();
  await logoutButton.click();
  
  await page.waitForURL(/\/$|login/);
}

export async function navigateToCart(page: Page): Promise<void> {
  const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
  await cartLink.click();
  await page.waitForURL(/cart/);
}

export async function navigateToCheckout(page: Page): Promise<void> {
  await navigateToCart(page);
  
  const checkoutButton = page.locator('[data-testid="checkout"], button:has-text("Checkout")').first();
  await checkoutButton.click();
  
  await page.waitForURL(/checkout/);
}

export async function completeCheckoutForm(
  page: Page,
  firstName: string = 'John',
  lastName: string = 'Doe',
  postalCode: string = '12345'
): Promise<void> {
  const firstNameInput = page.locator('#first-name').first();
  const lastNameInput = page.locator('#last-name').first();
  const postalCodeInput = page.locator('#postal-code').first();
  const continueButton = page.locator('#continue').first();
  
  await firstNameInput.fill(firstName);
  await lastNameInput.fill(lastName);
  await postalCodeInput.fill(postalCode);
  await continueButton.click();
}

export async function getCartItemCount(page: Page): Promise<number> {
  const cartItems = page.locator('.cart_item, .cart-item');
  return await cartItems.count();
}

export async function getCartTotal(page: Page): Promise<number> {
  const totalElement = page.locator('.cart-total, .summary_subtotal_label + .summary_value');
  const text = await totalElement.textContent();
  return parseFloat((text || '$0').replace(/[^0-9.-]+/g, ''));
}
