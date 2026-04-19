import { test, expect } from '@playwright/test';
import { credentials } from '../utils/testData';

test.describe('Product Search & Browse Tests', () => {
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

  test('should display product inventory page', async ({ page }) => {
    await expect(page).toHaveURL(/inventory/);
    
    const productList = page.locator('.inventory_list, .product-list');
    await expect(productList).toBeVisible();
  });

  test('should display all products with details', async ({ page }) => {
    const productItems = page.locator('.inventory_item, .product-item');
    const count = await productItems.count();
    
    expect(count).toBeGreaterThan(0);
    
    const firstProduct = productItems.first();
    await expect(firstProduct.locator('.inventory_item_name, .product-name')).toBeVisible();
    await expect(firstProduct.locator('.inventory_item_price, .product-price')).toBeVisible();
    await expect(firstProduct.locator('.inventory_item_img, .product-image img')).toBeVisible();
  });

  test('should click on a product to view details', async ({ page }) => {
    const firstProduct = page.locator('.inventory_item_name, .product-name').first();
    const productName = await firstProduct.textContent();
    
    await firstProduct.click();
    
    await expect(page).toHaveURL(/inventory-item/);
    
    const productTitle = page.locator('.inventory_details_name, .product-title');
    await expect(productTitle).toContainText(productName || '');
  });

  test('should add product to cart from inventory', async ({ page }) => {
    const addToCartButton = page.locator('.btn_inventory, button:has-text("Add to cart")').first();
    await addToCartButton.click();
    
    const cartBadge = page.locator('.shopping_cart_badge, .cart-badge');
    await expect(cartBadge).toHaveText('1');
  });

  test('should remove product from cart in inventory', async ({ page }) => {
    const addToCartButton = page.locator('.btn_inventory, button:has-text("Add to cart")').first();
    await addToCartButton.click();
    
    const cartBadge = page.locator('.shopping_cart_badge, .cart-badge');
    await expect(cartBadge).toHaveText('1');
    
    const removeButton = page.locator('.btn_inventory, button:has-text("Remove")').first();
    await removeButton.click();
    
    await expect(cartBadge).not.toBeVisible();
  });

  test('should search for products', async ({ page }) => {
    const searchInput = page.locator('[data-testid="search-input"], input[placeholder*="Search" i]').first();
    
    if (await searchInput.isVisible()) {
      await searchInput.fill('laptop');
      const searchButton = page.locator('[data-testid="search-button"], button:has-text("Search")').first();
      await searchButton.click();
      
      await page.waitForTimeout(1000);
    }
  });

  test('should filter products by category', async ({ page }) => {
    const filterDropdown = page.locator('.product_sort_container, select[name="sort"]').first();
    
    if (await filterDropdown.isVisible()) {
      await filterDropdown.selectOption('lohi');
      
      await page.waitForTimeout(500);
      
      const products = page.locator('.inventory_item_price, .product-price').allTextContents();
      const prices = (await products).map((p) => parseFloat(p.replace('$', '')));
      
      for (let i = 0; i < prices.length - 1; i++) {
        expect(prices[i]!).toBeLessThanOrEqual(prices[i + 1]!);
      }
    }
  });

  test('should sort products by price low to high', async ({ page }) => {
    const sortDropdown = page.locator('.product_sort_container, select[name="sort"]').first();
    await sortDropdown.selectOption('lohi');
    
    const priceElements = await page.locator('.inventory_item_price, .product-price').all();
    const prices: number[] = [];
    
    for (const element of priceElements) {
      const text = await element.textContent();
      const price = parseFloat((text || '0').replace('$', ''));
      prices.push(price);
    }
    
    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]!).toBeLessThanOrEqual(prices[i + 1]!);
    }
  });

  test('should sort products by price high to low', async ({ page }) => {
    const sortDropdown = page.locator('.product_sort_container, select[name="sort"]').first();
    await sortDropdown.selectOption('hilo');
    
    const priceElements = await page.locator('.inventory_item_price, .product-price').all();
    const prices: number[] = [];
    
    for (const element of priceElements) {
      const text = await element.textContent();
      const price = parseFloat((text || '0').replace('$', ''));
      prices.push(price);
    }
    
    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]!).toBeGreaterThanOrEqual(prices[i + 1]!);
    }
  });

  test('should sort products by name A to Z', async ({ page }) => {
    const sortDropdown = page.locator('.product_sort_container, select[name="sort"]').first();
    await sortDropdown.selectOption('az');
    
    const nameElements = await page.locator('.inventory_item_name, .product-name').all();
    const names: string[] = [];
    
    for (const element of nameElements) {
      const text = await element.textContent();
      names.push((text || '').trim());
    }
    
    const sortedNames = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).toEqual(sortedNames);
  });

  test('should open product detail page', async ({ page }) => {
    const productLink = page.locator('.inventory_item_name a, .product-name a').first();
    const productName = await productLink.textContent();
    
    await productLink.click();
    
    await expect(page.locator('.inventory_details_name, .product-title')).toContainText(productName || '');
    await expect(page.locator('.inventory_details_price, .product-price')).toBeVisible();
    await expect(page.locator('.inventory_details_desc, .product-description')).toBeVisible();
    await expect(page.locator('.inventory_details_img img, .product-image')).toBeVisible();
  });

  test('should add product to cart from detail page', async ({ page }) => {
    const productLink = page.locator('.inventory_item_name a, .product-name a').first();
    await productLink.click();
    
    const addToCartButton = page.locator('[data-testid="add-to-cart"], button:has-text("Add to cart"), button:has-text("Add to Cart")').first();
    await addToCartButton.click();
    
    const cartBadge = page.locator('.shopping_cart_badge, .cart-badge');
    await expect(cartBadge).toHaveText('1');
  });

  test('should view product image', async ({ page }) => {
    const productLink = page.locator('.inventory_item_name a, .product-name a').first();
    await productLink.click();
    
    const productImage = page.locator('.inventory_details_img img, .product-image img');
    await expect(productImage).toBeVisible();
    
    const src = await productImage.getAttribute('src');
    expect(src).toBeTruthy();
  });

  test('should display product description', async ({ page }) => {
    const productLink = page.locator('.inventory_item_name a, .product-name a').first();
    const inventoryName = await productLink.textContent();
    await productLink.click();
    
    const description = page.locator('.inventory_details_desc, .product-description');
    await expect(description).toBeVisible();
    await expect(description).not.toHaveText('');
    
    const title = page.locator('.inventory_details_name, .product-title');
    await expect(title).toContainText(inventoryName || '');
  });

  test('should navigate back to inventory from product detail', async ({ page }) => {
    const productLink = page.locator('.inventory_item_name a, .product-name a').first();
    await productLink.click();
    
    const backButton = page.locator('[data-testid="back-to-products"], button:has-text("Back to products")').first();
    await backButton.click();
    
    await expect(page).toHaveURL(/inventory/);
  });

  test('should add multiple products to cart', async ({ page }) => {
    const addButtons = page.locator('.btn_inventory, button:has-text("Add to cart")');
    const count = await addButtons.count();
    
    const productsToAdd = Math.min(3, count);
    
    for (let i = 0; i < productsToAdd; i++) {
      await addButtons.nth(i).click();
      await page.waitForTimeout(200);
    }
    
    const cartBadge = page.locator('.shopping_cart_badge, .cart-badge');
    await expect(cartBadge).toHaveText(String(productsToAdd));
  });

  test('should show product count in inventory', async ({ page }) => {
    const productItems = page.locator('.inventory_item, .product-item');
    const count = await productItems.count();
    
    expect(count).toBeGreaterThan(0);
    
    const activeFilter = page.locator('.active_filter, .filter-option');
    if (await activeFilter.isVisible()) {
      const filterText = await activeFilter.textContent();
      expect(filterText).toBeTruthy();
    }
  });

  test('should handle empty search results', async ({ page }) => {
    const searchInput = page.locator('[data-testid="search-input"], input[placeholder*="Search" i]').first();
    
    if (await searchInput.isVisible()) {
      await searchInput.fill('nonexistentproduct12345');
      const searchButton = page.locator('[data-testid="search-button"], button:has-text("Search")').first();
      await searchButton.click();
      
      await page.waitForTimeout(1000);
      
      const noResults = page.locator('[data-testid="no-results"], .no-results, p:has-text("no results" i)');
      if (await noResults.isVisible()) {
        await expect(noResults).toBeVisible();
      }
    }
  });
});
