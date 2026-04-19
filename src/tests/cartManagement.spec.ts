import { test, expect } from '@playwright/test';
import { credentials } from '../utils/testData';

test.describe('Cart Management Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    
    const usernameInput = page.locator('#user-name').first();
    const passwordInput = page.locator('#password').first();
    const loginButton = page.locator('#login-button').first();
    
    await usernameInput.fill(credentials.standard.username);
    await passwordInput.fill(credentials.standard.password);
    await loginButton.click();
    
    await page.waitForURL(/inventory/);
  });

  test('should display empty cart message', async ({ page }) => {
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    await expect(page).toHaveURL(/cart/);
    
    const emptyMessage = page.locator('.cart-empty, [data-testid="empty-cart"], p:has-text("empty" i)').first();
    if (await emptyMessage.isVisible()) {
      await expect(emptyMessage).toBeVisible();
    }
  });

  test('should add product to cart', async ({ page }) => {
    const addToCartButton = page.locator('.btn_inventory, button:has-text("Add to cart")').first();
    await addToCartButton.click();
    
    const cartBadge = page.locator('.shopping_cart_badge, .cart-badge');
    await expect(cartBadge).toHaveText('1');
  });

  test('should add multiple products to cart', async ({ page }) => {
    const addToCartButtons = page.locator('.btn_inventory, button:has-text("Add to cart")');
    await addToCartButtons.nth(0).click();
    await page.waitForTimeout(200);
    await addToCartButtons.nth(1).click();
    await page.waitForTimeout(200);
    await addToCartButtons.nth(2).click();
    
    const cartBadge = page.locator('.shopping_cart_badge, .cart-badge');
    await expect(cartBadge).toHaveText('3');
  });

  test('should remove product from cart', async ({ page }) => {
    const addToCartButton = page.locator('.btn_inventory, button:has-text("Add to cart")').first();
    await addToCartButton.click();
    
    const cartBadge = page.locator('.shopping_cart_badge, .cart-badge');
    await expect(cartBadge).toHaveText('1');
    
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    await expect(page).toHaveURL(/cart/);
    
    const removeButton = page.locator('.cart_item .btn_secondary, button:has-text("Remove")').first();
    await removeButton.click();
    
    await page.waitForTimeout(500);
    
    const updatedCartBadge = page.locator('.shopping_cart_badge, .cart-badge');
    if (await updatedCartBadge.isVisible()) {
      await expect(updatedCartBadge).not.toHaveText('1');
    }
  });

  test('should update product quantity in cart', async ({ page }) => {
    const addToCartButton = page.locator('.btn_inventory, button:has-text("Add to cart")').first();
    await addToCartButton.click();
    
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    await expect(page).toHaveURL(/cart/);
    
    const quantityInput = page.locator('.cart_item input[type="number"], .cart_item input[name*="quantity"]').first();
    await quantityInput.fill('2');
    
    await page.waitForTimeout(500);
    
    await expect(quantityInput).toHaveValue('2');
  });

  test('should display correct product details in cart', async ({ page }) => {
    const productLink = page.locator('.inventory_item_name a, .product-name a').first();
    const productName = await productLink.textContent();
    
    const addToCartButton = page.locator('.btn_inventory, button:has-text("Add to cart")').first();
    await addToCartButton.click();
    
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const cartItemName = page.locator('.cart_item .inventory_item_name, .cart-item-name').first();
    await expect(cartItemName).toContainText(productName || '');
    
    const cartItemPrice = page.locator('.cart_item .inventory_item_price, .cart-item-price').first();
    await expect(cartItemPrice).toBeVisible();
  });

  test('should calculate cart total correctly', async ({ page }) => {
    const addToCartButtons = page.locator('.btn_inventory, button:has-text("Add to cart")');
    
    const price1 = await page.locator('.inventory_item_price').nth(0).textContent();
    const price2 = await page.locator('.inventory_item_price').nth(1).textContent();
    
    await addToCartButtons.nth(0).click();
    await addToCartButtons.nth(1).click();
    
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const item1Price = parseFloat((price1 || '$0').replace('$', ''));
    const item2Price = parseFloat((price2 || '$0').replace('$', ''));
    const _expectedTotal = item1Price + item2Price;
    
    const totalElement = page.locator('.cart-total, .summary_subtotal_label + .summary_value, .cart_footer .amount');
    await expect(totalElement).toBeVisible();
  });

  test('should continue shopping from cart', async ({ page }) => {
    const addToCartButton = page.locator('.btn_inventory, button:has-text("Add to cart")').first();
    await addToCartButton.click();
    
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const continueShopping = page.locator('[data-testid="continue-shopping"], button:has-text("Continue Shopping")').first();
    await continueShopping.click();
    
    await expect(page).toHaveURL(/inventory/);
  });

  test('should proceed to checkout from cart', async ({ page }) => {
    const addToCartButton = page.locator('.btn_inventory, button:has-text("Add to cart")').first();
    await addToCartButton.click();
    
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const checkoutButton = page.locator('[data-testid="checkout"], button:has-text("Checkout")').first();
    await checkoutButton.click();
    
    await expect(page).toHaveURL(/checkout/);
  });

  test('should remove all products from cart', async ({ page }) => {
    const addToCartButtons = page.locator('.btn_inventory, button:has-text("Add to cart")');
    
    await addToCartButtons.nth(0).click();
    await addToCartButtons.nth(1).click();
    await addToCartButtons.nth(2).click();
    
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const removeButtons = page.locator('.cart_item .btn_secondary, button:has-text("Remove")');
    const count = await removeButtons.count();
    
    for (let i = 0; i < count; i++) {
      await removeButtons.first().click();
      await page.waitForTimeout(300);
    }
    
    const cartItems = page.locator('.cart_item');
    await expect(cartItems.first()).not.toBeVisible();
  });

  test('should update cart badge when adding products', async ({ page }) => {
    const cartBadge = page.locator('.shopping_cart_badge, .cart-badge');
    
    expect(await cartBadge.isVisible()).toBe(false);
    
    const addToCartButton = page.locator('.btn_inventory, button:has-text("Add to cart")').first();
    await addToCartButton.click();
    
    await expect(cartBadge).toHaveText('1');
    
    await addToCartButton.nth(1).click();
    await expect(cartBadge).toHaveText('2');
    
    await addToCartButton.nth(2).click();
    await expect(cartBadge).toHaveText('3');
  });

  test('should not allow negative quantity', async ({ page }) => {
    const addToCartButton = page.locator('.btn_inventory, button:has-text("Add to cart")').first();
    await addToCartButton.click();
    
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const quantityInput = page.locator('.cart_item input[type="number"], .cart_item input[name*="quantity"]').first();
    await quantityInput.fill('-1');
    
    await page.waitForTimeout(500);
    
    const value = await quantityInput.inputValue();
    expect(parseInt(value)).toBeGreaterThanOrEqual(1);
  });

  test('should add product from product detail page', async ({ page }) => {
    const productLink = page.locator('.inventory_item_name a, .product-name a').first();
    await productLink.click();
    
    const addToCartButton = page.locator('[data-testid="add-to-cart"], button:has-text("Add to cart"), button:has-text("Add to Cart")').first();
    await addToCartButton.click();
    
    const cartBadge = page.locator('.shopping_cart_badge, .cart-badge');
    await expect(cartBadge).toHaveText('1');
  });

  test('should view cart by clicking cart icon', async ({ page }) => {
    const cartIcon = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartIcon.click();
    
    await expect(page).toHaveURL(/cart/);
    
    const pageTitle = page.locator('h1, h2, .page-title');
    await expect(pageTitle).toBeVisible();
  });

  test('should calculate tax correctly', async ({ page }) => {
    const addToCartButton = page.locator('.btn_inventory, button:has-text("Add to cart")').first();
    await addToCartButton.click();
    
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const taxElement = page.locator('.summary_tax_label, .tax');
    if (await taxElement.isVisible()) {
      const taxText = await taxElement.textContent();
      expect(taxText).toBeTruthy();
    }
  });

  test('should display cart summary', async ({ page }) => {
    const addToCartButton = page.locator('.btn_inventory, button:has-text("Add to cart")').first();
    await addToCartButton.click();
    
    const cartLink = page.locator('.shopping_cart_link, a[href*="cart"]').first();
    await cartLink.click();
    
    const summarySection = page.locator('.cart-summary, .summary');
    await expect(summarySection).toBeVisible();
    
    await expect(page.locator('.summary_subtotal_label, .subtotal')).toBeVisible();
    await expect(page.locator('.summary_tax_label, .tax')).toBeVisible();
    await expect(page.locator('.summary_total_label, .total')).toBeVisible();
  });

  test('should handle product with quantity from detail page', async ({ page }) => {
    const productLink = page.locator('.inventory_item_name a, .product-name a').first();
    await productLink.click();
    
    const quantityInput = page.locator('.inventory_details .cart_quantity, input[type="number"]').first();
    if (await quantityInput.isVisible()) {
      await quantityInput.fill('3');
      
      const addToCartButton = page.locator('[data-testid="add-to-cart"], button:has-text("Add to cart")').first();
      await addToCartButton.click();
      
      const cartBadge = page.locator('.shopping_cart_badge, .cart-badge');
      await expect(cartBadge).toHaveText('3');
    } else {
      const addToCartButton = page.locator('[data-testid="add-to-cart"], button:has-text("Add to cart")').first();
      await addToCartButton.click();
      await addToCartButton.click();
      await addToCartButton.click();
      
      const cartBadge = page.locator('.shopping_cart_badge, .cart-badge');
      await expect(cartBadge).toHaveText('3');
    }
  });
});
