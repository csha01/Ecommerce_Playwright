import { BasePage } from './BasePage';
import { Locator, Page, expect } from '@playwright/test';

export class HomePage extends BasePage {
  private readonly searchInput: Locator;
  private readonly searchButton: Locator;
  private readonly productCards: Locator;
  private readonly navigationMenu: Locator;
  private readonly cartIcon: Locator;
  private readonly cartBadge: Locator;
  private readonly loginButton: Locator;
  private readonly logoutButton: Locator;
  private readonly userMenu: Locator;
  private readonly sortDropdown: Locator;
  private readonly filterOptions: Locator;
  private readonly categoryMenu: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.locator('[data-testid="search-input"], input[placeholder*="Search" i]');
    this.searchButton = page.locator('[data-testid="search-button"], button:has-text("Search"), button[aria-label*="search" i]');
    this.productCards = page.locator('[data-testid="product-card"], .product-item, [class*="product"]');
    this.navigationMenu = page.locator('nav, [role="navigation"], .navbar, .menu');
    this.cartIcon = page.locator('[data-testid="cart-icon"], .cart-icon, a[href*="cart"], button[aria-label*="cart" i]').first();
    this.cartBadge = page.locator('[data-testid="cart-badge"], .cart-badge, .cart-count');
    this.loginButton = page.locator('[data-testid="login-button"], a:has-text("Login"), button:has-text("Log in")');
    this.logoutButton = page.locator('[data-testid="logout-button"], a:has-text("Logout"), button:has-text("Log out")');
    this.userMenu = page.locator('[data-testid="user-menu"], .user-menu, .account-menu');
    this.sortDropdown = page.locator('[data-testid="sort-dropdown"], select[name*="sort"], .sort-select');
    this.filterOptions = page.locator('[data-testid="filter-option"], .filter-option, input[type="checkbox"]');
    this.categoryMenu = page.locator('[data-testid="category-menu"], .category-menu, .categories');
  }

  async searchForProduct(searchTerm: string): Promise<void> {
    await this.searchInput.clear();
    await this.searchInput.fill(searchTerm);
    await this.searchButton.click();
    await this.waitForLoadState('networkidle');
  }

  async searchForProductAndSelectFirst(searchTerm: string): Promise<void> {
    await this.searchForProduct(searchTerm);
    const firstProduct = this.productCards.first();
    await firstProduct.waitFor({ state: 'visible', timeout: 10000 });
    await firstProduct.click();
  }

  async addProductToCart(productIndex: number = 0): Promise<void> {
    const addToCartButtons = this.page.locator('[data-testid="add-to-cart"], button:has-text("Add to cart"), .add-to-cart').nth(productIndex);
    await addToCartButtons.waitFor({ state: 'visible' });
    await addToCartButtons.click();
  }

  async openCart(): Promise<void> {
    await this.cartIcon.click();
    await this.waitForURL(/cart|checkout/i);
  }

  async getProductCount(): Promise<number> {
    return await this.productCards.count();
  }

  async getProductName(productIndex: number): Promise<string> {
    const productName = this.page.locator('[data-testid="product-name"], .product-name, h3, h4').nth(productIndex);
    return await productName.textContent() || '';
  }

  async getProductPrice(productIndex: number): Promise<number> {
    const priceElement = this.page.locator('[data-testid="product-price"], .product-price, .price').nth(productIndex);
    const priceText = await priceElement.textContent();
    return this.parsePrice(priceText || '0');
  }

  async sortProducts(sortOption: 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc' | 'rating'): Promise<void> {
    await this.sortDropdown.selectOption(sortOption);
    await this.waitForLoadState('networkidle');
  }

  async filterByCategory(category: string): Promise<void> {
    const categoryCheckbox = this.page.locator(`[data-testid*="${category.toLowerCase()}"], input[value*="${category.toLowerCase()}" i]`);
    await categoryCheckbox.check();
    await this.waitForLoadState('networkidle');
  }

  async clearFilters(): Promise<void> {
    const clearButton = this.page.locator('[data-testid="clear-filters"], button:has-text("Clear"), .clear-filters');
    if (await clearButton.isVisible()) {
      await clearButton.click();
    }
  }

  async getCartBadgeCount(): Promise<number> {
    const badge = this.cartBadge;
    if (await badge.isVisible()) {
      const text = await badge.textContent();
      return parseInt(text || '0', 10);
    }
    return 0;
  }

  async isUserLoggedIn(): Promise<boolean> {
    return await this.logoutButton.isVisible();
  }

  async login(username: string, password: string): Promise<void> {
    await this.loginButton.click();
    await this.waitForURL(/login|signin/i);
    
    const emailInput = this.page.locator('input[type="email"], input[name="email"], input[id="email"], input[placeholder*="email" i]');
    const passwordInput = this.page.locator('input[type="password"], input[name="password"], input[id="password"]');
    const submitButton = this.page.locator('button[type="submit"], button:has-text("Login"), button:has-text("Sign in")');
    
    await emailInput.fill(username);
    await passwordInput.fill(password);
    await submitButton.click();
    await this.waitForLoadState('networkidle');
  }

  async logout(): Promise<void> {
    await this.userMenu.click();
    await this.logoutButton.click();
    await this.waitForLoadState('networkidle');
  }

  async getFeaturedProducts(): Promise<string[]> {
    const featuredSection = this.page.locator('[data-testid="featured-products"], .featured-products, .bestsellers');
    const productNames: string[] = [];
    
    if (await featuredSection.isVisible()) {
      const products = await this.page.locator('.product-name, h3, h4').all();
      for (const product of products) {
        const text = await product.textContent();
        if (text) productNames.push(text.trim());
      }
    }
    
    return productNames;
  }

  async navigateToCategory(categoryName: string): Promise<void> {
    const categoryLink = this.page.locator(`a:has-text("${categoryName}"), button:has-text("${categoryName}")`).first();
    await categoryLink.click();
    await this.waitForLoadState('networkidle');
  }

  async hoverOverProduct(productIndex: number): Promise<void> {
    const product = this.productCards.nth(productIndex);
    await product.hover();
  }

  async quickViewProduct(productIndex: number): Promise<void> {
    await this.hoverOverProduct(productIndex);
    const quickViewButton = this.page.locator('[data-testid="quick-view"], button:has-text("Quick view")').first();
    await quickViewButton.click();
  }

  async addMultipleProductsToCart(productIndices: number[]): Promise<void> {
    for (const index of productIndices) {
      await this.addProductToCart(index);
      await this.page.waitForTimeout(500);
    }
  }

  async assertSearchResultsVisible(): Promise<void> {
    await expect(this.productCards.first()).toBeVisible();
  }

  async assertCartBadgeUpdated(expectedCount: number): Promise<void> {
    await expect(this.cartBadge).toHaveText(String(expectedCount));
  }

  async assertUserLoggedIn(username: string): Promise<void> {
    await expect(this.userMenu).toContainText(username);
  }

  async getProductDetails(productIndex: number): Promise<{ name: string; price: number; rating?: string; description?: string }> {
    const name = await this.getProductName(productIndex);
    const price = await this.getProductPrice(productIndex);
    
    let rating: string | undefined;
    let description: string | undefined;
    
    const ratingElement = this.page.locator('.rating, [class*="star"]').nth(productIndex);
    if (await ratingElement.isVisible()) {
      rating = await ratingElement.textContent() || undefined;
    }
    
    const descriptionElement = this.page.locator('.product-description, .description').nth(productIndex);
    if (await descriptionElement.isVisible()) {
      description = await descriptionElement.textContent() || undefined;
    }
    
    return { name, price, rating, description };
  }

  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
    await this.waitForSelector('.content, main, [role="main"]', { state: 'visible' });
  }

  async refreshPage(): Promise<void> {
    await this.reload();
    await this.waitForPageLoad();
  }

  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  async assertCorrectPage(): Promise<void> {
    await expect(this.page).toHaveTitle(/shop|store|product|ecommerce/i);
  }
}
