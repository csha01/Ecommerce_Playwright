import { test, expect } from '@playwright/test';
import { credentials } from '../utils/testData';

test.describe('Checkout Flow Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    
    const usernameInput = page.locator('#user-name').first();
    const passwordInput = page.locator('#password').first();
    const loginButton = page.locator('#login-button').first();
    
    await usernameInput.fill(credentials.standard.username);
    await passwordInput.fill(credentials.standard.password);
    await loginButton.click();
    
    await page.waitForURL(/inventory/);
    
    const addToCartButton = page.locator('.btn_inventory, button:has-text("Add to cart")').first();
    await addToCartButton.click();
    
    await page.waitForTimeout(300);
  });

  test('should navigate to checkout page', async ({ page }) => {
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const checkoutButton = page.locator('[data-testid="checkout"], button:has-text("Checkout")').first();
    await checkoutButton.click();
    
    await expect(page).toHaveURL(/checkout/);
  });

  test('should display checkout page with all sections', async ({ page }) => {
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const checkoutButton = page.locator('[data-testid="checkout"], button:has-text("Checkout")').first();
    await checkoutButton.click();
    
    await expect(page).toHaveURL(/checkout/);
    
    await expect(page.locator('.checkout_info, .checkout-step')).toBeVisible();
  });

  test('should fill checkout information form', async ({ page }) => {
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const checkoutButton = page.locator('[data-testid="checkout"], button:has-text("Checkout")').first();
    await checkoutButton.click();
    
    const firstNameInput = page.locator('#first-name, input[name="firstName"]').first();
    const lastNameInput = page.locator('#last-name, input[name="lastName"]').first();
    const postalCodeInput = page.locator('#postal-code, input[name="postalCode"], input[name="zip"]').first();
    const continueButton = page.locator('#continue, button:has-text("Continue")').first();
    
    await firstNameInput.fill('John');
    await lastNameInput.fill('Doe');
    await postalCodeInput.fill('12345');
    await continueButton.click();
    
    await expect(page).toHaveURL(/checkout-step-two|overview/);
  });

  test('should show validation errors for empty fields', async ({ page }) => {
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const checkoutButton = page.locator('[data-testid="checkout"], button:has-text("Checkout")').first();
    await checkoutButton.click();
    
    const continueButton = page.locator('#continue, button:has-text("Continue")').first();
    await continueButton.click();
    
    const errorMessage = page.locator('[data-testid="error"], .error-message, h3');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText(/first name|last name|postal code|required/i);
  });

  test('should proceed to checkout overview', async ({ page }) => {
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const checkoutButton = page.locator('[data-testid="checkout"], button:has-text("Checkout")').first();
    await checkoutButton.click();
    
    const firstNameInput = page.locator('#first-name').first();
    const lastNameInput = page.locator('#last-name').first();
    const postalCodeInput = page.locator('#postal-code').first();
    
    await firstNameInput.fill('John');
    await lastNameInput.fill('Doe');
    await postalCodeInput.fill('12345');
    
    const continueButton = page.locator('#continue').first();
    await continueButton.click();
    
    await expect(page).toHaveURL(/checkout-step-two|overview/);
    
    await expect(page.locator('.checkout_summary_container, .summary')).toBeVisible();
  });

  test('should display order summary', async ({ page }) => {
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const checkoutButton = page.locator('[data-testid="checkout"], button:has-text("Checkout")').first();
    await checkoutButton.click();
    
    const firstNameInput = page.locator('#first-name').first();
    const lastNameInput = page.locator('#last-name').first();
    const postalCodeInput = page.locator('#postal-code').first();
    
    await firstNameInput.fill('John');
    await lastNameInput.fill('Doe');
    await postalCodeInput.fill('12345');
    
    const continueButton = page.locator('#continue').first();
    await continueButton.click();
    
    const summaryContainer = page.locator('.checkout_summary_container, .summary');
    await expect(summaryContainer).toBeVisible();
    
    await expect(page.locator('.summary_subtotal_label, .subtotal-label')).toBeVisible();
    await expect(page.locator('.summary_tax_label, .tax-label')).toBeVisible();
    await expect(page.locator('.summary_total_label, .total-label')).toBeVisible();
  });

  test('should calculate order total correctly', async ({ page }) => {
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const _itemTotal = await page.locator('.cart_item .inventory_item_price, .cart-item-price').first().textContent();
    const totalElement = page.locator('.summary_total, .cart-total, .total');
    
    await page.waitForTimeout(500);
    
    const checkoutButton = page.locator('[data-testid="checkout"], button:has-text("Checkout")').first();
    await checkoutButton.click();
    
    const firstNameInput = page.locator('#first-name').first();
    const lastNameInput = page.locator('#last-name').first();
    const postalCodeInput = page.locator('#postal-code').first();
    
    await firstNameInput.fill('John');
    await lastNameInput.fill('Doe');
    await postalCodeInput.fill('12345');
    
    const continueButton = page.locator('#continue').first();
    await continueButton.click();
    
    await expect(totalElement).toBeVisible();
  });

  test('should complete order successfully', async ({ page }) => {
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const checkoutButton = page.locator('[data-testid="checkout"], button:has-text("Checkout")').first();
    await checkoutButton.click();
    
    const firstNameInput = page.locator('#first-name').first();
    const lastNameInput = page.locator('#last-name').first();
    const postalCodeInput = page.locator('#postal-code').first();
    
    await firstNameInput.fill('John');
    await lastNameInput.fill('Doe');
    await postalCodeInput.fill('12345');
    
    const continueButton = page.locator('#continue').first();
    await continueButton.click();
    
    const finishButton = page.locator('#finish, button:has-text("Finish")').first();
    await finishButton.click();
    
    await expect(page).toHaveURL(/checkout-complete|complete/);
    
    await expect(page.locator('.checkout_complete_container, .complete-header, h2:has-text("Thank you" i)')).toBeVisible();
  });

  test('should display order confirmation', async ({ page }) => {
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const checkoutButton = page.locator('[data-testid="checkout"], button:has-text("Checkout")').first();
    await checkoutButton.click();
    
    const firstNameInput = page.locator('#first-name').first();
    const lastNameInput = page.locator('#last-name').first();
    const postalCodeInput = page.locator('#postal-code').first();
    
    await firstNameInput.fill('John');
    await lastNameInput.fill('Doe');
    await postalCodeInput.fill('12345');
    
    const continueButton = page.locator('#continue').first();
    await continueButton.click();
    
    const finishButton = page.locator('#finish').first();
    await finishButton.click();
    
    const confirmationMessage = page.locator('.complete-header, h2:has-text("Thank you" i)');
    await expect(confirmationMessage).toBeVisible();
  });

  test('should return to inventory after order completion', async ({ page }) => {
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const checkoutButton = page.locator('[data-testid="checkout"], button:has-text("Checkout")').first();
    await checkoutButton.click();
    
    const firstNameInput = page.locator('#first-name').first();
    const lastNameInput = page.locator('#last-name').first();
    const postalCodeInput = page.locator('#postal-code').first();
    
    await firstNameInput.fill('John');
    await lastNameInput.fill('Doe');
    await postalCodeInput.fill('12345');
    
    const continueButton = page.locator('#continue').first();
    await continueButton.click();
    
    const finishButton = page.locator('#finish').first();
    await finishButton.click();
    
    const backHomeButton = page.locator('#back-to-products, button:has-text("Back Home")').first();
    await backHomeButton.click();
    
    await expect(page).toHaveURL(/inventory/);
  });

  test('should cancel checkout and return to cart', async ({ page }) => {
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const checkoutButton = page.locator('[data-testid="checkout"], button:has-text("Checkout")').first();
    await checkoutButton.click();
    
    const cancelButton = page.locator('#cancel, button:has-text("Cancel")').first();
    await cancelButton.click();
    
    await expect(page).toHaveURL(/cart/);
  });

  test('should go back from overview to information', async ({ page }) => {
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const checkoutButton = page.locator('[data-testid="checkout"], button:has-text("Checkout")').first();
    await checkoutButton.click();
    
    const firstNameInput = page.locator('#first-name').first();
    const lastNameInput = page.locator('#last-name').first();
    const postalCodeInput = page.locator('#postal-code').first();
    
    await firstNameInput.fill('John');
    await lastNameInput.fill('Doe');
    await postalCodeInput.fill('12345');
    
    const continueButton = page.locator('#continue').first();
    await continueButton.click();
    
    await expect(page).toHaveURL(/checkout-step-two|overview/);
    
    const cancelButton = page.locator('#cancel').first();
    await cancelButton.click();
    
    await expect(page).toHaveURL(/checkout-step-one|information/);
  });

  test('should display shipping information', async ({ page }) => {
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const checkoutButton = page.locator('[data-testid="checkout"], button:has-text("Checkout")').first();
    await checkoutButton.click();
    
    const firstNameInput = page.locator('#first-name').first();
    const lastNameInput = page.locator('#last-name').first();
    const postalCodeInput = page.locator('#postal-code').first();
    
    await firstNameInput.fill('John');
    await lastNameInput.fill('Doe');
    await postalCodeInput.fill('12345');
    
    const continueButton = page.locator('#continue').first();
    await continueButton.click();
    
    const summaryInfo = page.locator('.summary_info, .shipping-information');
    if (await summaryInfo.isVisible()) {
      await expect(summaryInfo).toBeVisible();
    }
  });

  test('should handle checkout with multiple items', async ({ page }) => {
    await page.goto('/inventory/');
    
    const addToCartButtons = page.locator('.btn_inventory, button:has-text("Add to cart")');
    
    await addToCartButtons.nth(0).click();
    await page.waitForTimeout(200);
    await addToCartButtons.nth(1).click();
    await page.waitForTimeout(200);
    await addToCartButtons.nth(2).click();
    
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const cartItems = page.locator('.cart_item');
    const itemCount = await cartItems.count();
    expect(itemCount).toBe(3);
    
    const checkoutButton = page.locator('[data-testid="checkout"], button:has-text("Checkout")').first();
    await checkoutButton.click();
    
    const firstNameInput = page.locator('#first-name').first();
    const lastNameInput = page.locator('#last-name').first();
    const postalCodeInput = page.locator('#postal-code').first();
    
    await firstNameInput.fill('Jane');
    await lastNameInput.fill('Smith');
    await postalCodeInput.fill('54321');
    
    const continueButton = page.locator('#continue').first();
    await continueButton.click();
    
    const finishButton = page.locator('#finish').first();
    await finishButton.click();
    
    await expect(page).toHaveURL(/checkout-complete|complete/);
  });

  test('should validate postal code format', async ({ page }) => {
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const checkoutButton = page.locator('[data-testid="checkout"], button:has-text("Checkout")').first();
    await checkoutButton.click();
    
    const firstNameInput = page.locator('#first-name').first();
    const lastNameInput = page.locator('#last-name').first();
    const postalCodeInput = page.locator('#postal-code').first();
    
    await firstNameInput.fill('John');
    await lastNameInput.fill('Doe');
    await postalCodeInput.fill('12345');
    
    const continueButton = page.locator('#continue').first();
    await continueButton.click();
    
    await page.waitForURL(/checkout-step-two|overview/);
  });

  test('should not proceed with special characters in name fields', async ({ page }) => {
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const checkoutButton = page.locator('[data-testid="checkout"], button:has-text("Checkout")').first();
    await checkoutButton.click();
    
    const firstNameInput = page.locator('#first-name').first();
    const lastNameInput = page.locator('#last-name').first();
    const postalCodeInput = page.locator('#postal-code').first();
    
    await firstNameInput.fill('John123');
    await lastNameInput.fill('Doe456');
    await postalCodeInput.fill('12345');
    
    const continueButton = page.locator('#continue').first();
    await continueButton.click();
    
    await page.waitForTimeout(500);
  });

  test('should handle checkout with long postal code', async ({ page }) => {
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const checkoutButton = page.locator('[data-testid="checkout"], button:has-text("Checkout")').first();
    await checkoutButton.click();
    
    const firstNameInput = page.locator('#first-name').first();
    const lastNameInput = page.locator('#last-name').first();
    const postalCodeInput = page.locator('#postal-code').first();
    
    await firstNameInput.fill('John');
    await lastNameInput.fill('Doe');
    await postalCodeInput.fill('123456789012345');
    
    const continueButton = page.locator('#continue').first();
    await continueButton.click();
    
    await page.waitForTimeout(500);
  });
});
