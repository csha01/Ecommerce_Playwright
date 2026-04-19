import { BasePage } from './BasePage';
import { Locator, Page, expect } from '@playwright/test';

export class ProductPage extends BasePage {
  private readonly productTitle: Locator;
  private readonly productPrice: Locator;
  private readonly productDescription: Locator;
  private readonly productImage: Locator;
  private readonly addToCartButton: Locator;
  private readonly addToWishlistButton: Locator;
  private readonly quantityInput: Locator;
  private readonly decreaseQuantityButton: Locator;
  private readonly increaseQuantityButton: Locator;
  private readonly sizeSelector: Locator;
  private readonly colorSelector: Locator;
  private readonly sizeOptions: Locator;
  private readonly colorOptions: Locator;
  private readonly productBreadcrumb: Locator;
  private readonly productRating: Locator;
  private readonly productReviews: Locator;
  private readonly relatedProducts: Locator;
  private readonly thumbnails: Locator;
  private readonly mainImage: Locator;
  private readonly productDetails: Locator;
  private readonly availability: Locator;
  private readonly sku: Locator;
  private readonly brand: Locator;
  private readonly category: Locator;
  private readonly tags: Locator;

  constructor(page: Page) {
    super(page);
    this.productTitle = page.locator('[data-testid="product-title"], h1.product-title, h1[itemprop="name"]').first();
    this.productPrice = page.locator('[data-testid="product-price"], .product-price, [itemprop="price"]').first();
    this.productDescription = page.locator('[data-testid="product-description"], .product-description, [itemprop="description"]').first();
    this.productImage = page.locator('[data-testid="product-image"], .product-image img, [itemprop="image"]').first();
    this.addToCartButton = page.locator('[data-testid="add-to-cart"], button:has-text("Add to cart"), .add-to-cart').first();
    this.addToWishlistButton = page.locator('[data-testid="add-to-wishlist"], button:has-text("Add to wishlist"), .add-to-wishlist').first();
    this.quantityInput = page.locator('[data-testid="quantity-input"], input[name="quantity"], input[type="number"]').first();
    this.decreaseQuantityButton = page.locator('[data-testid="decrease-quantity"], button:has-text("-"), .decrease-qty').first();
    this.increaseQuantityButton = page.locator('[data-testid="increase-quantity"], button:has-text("+"), .increase-qty').first();
    this.sizeSelector = page.locator('[data-testid="size-selector"], select[name="size"], .size-selector').first();
    this.colorSelector = page.locator('[data-testid="color-selector"], select[name="color"], .color-selector').first();
    this.sizeOptions = page.locator('.size-option, button[data-size], [data-testid*="size"]');
    this.colorOptions = page.locator('.color-option, button[data-color], [data-testid*="color"]');
    this.productBreadcrumb = page.locator('.breadcrumb, nav[aria-label="Breadcrumb"], .breadcrumbs');
    this.productRating = page.locator('[data-testid="product-rating"], .product-rating, .stars, [itemprop="ratingValue"]').first();
    this.productReviews = page.locator('[data-testid="product-reviews"], .product-reviews, .reviews-count').first();
    this.relatedProducts = page.locator('[data-testid="related-products"], .related-products, .you-may-also-like');
    this.thumbnails = page.locator('.thumbnail, .product-thumbnails img, [data-testid="thumbnail"]');
    this.mainImage = page.locator('.main-image, .product-main-image, [data-testid="main-image"]').first();
    this.productDetails = page.locator('[data-testid="product-details"], .product-details');
    this.availability = page.locator('[data-testid="availability"], .availability, .stock-status, [itemprop="availability"]').first();
    this.sku = page.locator('[data-testid="sku"], .sku, [itemprop="sku"]').first();
    this.brand = page.locator('[data-testid="brand"], .brand, [itemprop="brand"]').first();
    this.category = page.locator('[data-testid="category"], .category, [itemprop="category"]').first();
    this.tags = page.locator('[data-testid="tags"], .tags, .product-tags');
  }

  async getProductTitle(): Promise<string> {
    await this.productTitle.waitFor({ state: 'visible' });
    return (await this.productTitle.textContent()) || '';
  }

  async getProductPrice(): Promise<number> {
    const priceText = await this.productPrice.textContent();
    return this.parsePrice(priceText || '0');
  }

  async getProductDescription(): Promise<string> {
    return (await this.productDescription.textContent()) || '';
  }

  async getProductImage(): Promise<string | null> {
    return await this.productImage.getAttribute('src');
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.waitFor({ state: 'visible', timeout: 5000 });
    await this.addToCartButton.click();
    await this.page.waitForTimeout(500);
  }

  async addToCartWithQuantity(quantity: number): Promise<void> {
    await this.setQuantity(quantity);
    await this.addToCart();
  }

  async setQuantity(quantity: number): Promise<void> {
    await this.quantityInput.clear();
    await this.quantityInput.fill(String(quantity));
  }

  async increaseQuantity(times: number = 1): Promise<void> {
    for (let i = 0; i < times; i++) {
      await this.increaseQuantityButton.click();
      await this.page.waitForTimeout(100);
    }
  }

  async decreaseQuantity(times: number = 1): Promise<void> {
    for (let i = 0; i < times; i++) {
      await this.decreaseQuantityButton.click();
      await this.page.waitForTimeout(100);
    }
  }

  async selectSize(size: string): Promise<void> {
    if (await this.sizeSelector.isVisible()) {
      await this.sizeSelector.selectOption(size);
    } else {
      const sizeOption = this.sizeOptions.filter({ hasText: new RegExp(`^${size}$`, 'i') }).first();
      await sizeOption.click();
    }
  }

  async selectColor(color: string): Promise<void> {
    if (await this.colorSelector.isVisible()) {
      await this.colorSelector.selectOption(color);
    } else {
      const colorOption = this.colorOptions.filter({ hasText: new RegExp(`^${color}$`, 'i') }).first();
      await colorOption.click();
    }
  }

  async addToWishlist(): Promise<void> {
    await this.addToWishlistButton.click();
  }

  async getProductRating(): Promise<string> {
    return (await this.productRating.textContent()) || '';
  }

  async getReviewCount(): Promise<number> {
    const reviewsText = await this.productReviews.textContent();
    const match = reviewsText?.match(/\d+/);
    return match ? parseInt(match[0], 10) : 0;
  }

  async selectThumbnail(index: number): Promise<void> {
    const thumbnail = this.thumbnails.nth(index);
    await thumbnail.click();
    await this.page.waitForTimeout(300);
  }

  async zoomImage(): Promise<void> {
    await this.mainImage.hover();
    await this.page.waitForTimeout(500);
    const zoomButton = this.page.locator('[data-testid="zoom-image"], button:has-text("Zoom"), .zoom').first();
    if (await zoomButton.isVisible()) {
      await zoomButton.click();
    }
  }

  async getRelatedProductsCount(): Promise<number> {
    return await this.relatedProducts.locator('.product-item, .product').count();
  }

  async clickRelatedProduct(index: number): Promise<void> {
    await this.relatedProducts.locator('.product-item, .product').nth(index).click();
  }

  async getBreadcrumbItems(): Promise<string[]> {
    const items = await this.page.locator('.breadcrumb-item, .breadcrumb a, nav[aria-label="Breadcrumb"] a').all();
    const breadcrumbs: string[] = [];
    for (const item of items) {
      const text = await item.textContent();
      if (text) breadcrumbs.push(text.trim());
    }
    return breadcrumbs;
  }

  async navigateToBreadcrumb(index: number): Promise<void> {
    await this.page.locator('.breadcrumb-item, .breadcrumb a').nth(index).click();
  }

  async isInStock(): Promise<boolean> {
    const availabilityText = await this.availability.textContent();
    return availabilityText?.toLowerCase().includes('in stock') || false;
  }

  async isOutOfStock(): Promise<boolean> {
    const availabilityText = await this.availability.textContent();
    return availabilityText?.toLowerCase().includes('out of stock') || false;
  }

  async isLimitedStock(): Promise<boolean> {
    const availabilityText = await this.availability.textContent();
    return availabilityText?.toLowerCase().includes('limited') || false;
  }

  async getAvailabilityText(): Promise<string> {
    return (await this.availability.textContent()) || '';
  }

  async getSku(): Promise<string> {
    return (await this.sku.textContent()) || '';
  }

  async getBrand(): Promise<string> {
    return (await this.brand.textContent()) || '';
  }

  async getCategory(): Promise<string> {
    return (await this.category.textContent()) || '';
  }

  async getTags(): Promise<string[]> {
    const tagElements = await this.page.locator('.tag, .product-tag').all();
    const tags: string[] = [];
    for (const tag of tagElements) {
      const text = await tag.textContent();
      if (text) tags.push(text.trim());
    }
    return tags;
  }

  async getAllProductDetails(): Promise<{
    title: string;
    price: number;
    description: string;
    image: string | null;
    rating: string;
    reviewCount: number;
    availability: string;
    sku: string;
    brand: string;
    category: string;
    tags: string[];
  }> {
    return {
      title: await this.getProductTitle(),
      price: await this.getProductPrice(),
      description: await this.getProductDescription(),
      image: await this.getProductImage(),
      rating: await this.getProductRating(),
      reviewCount: await this.getReviewCount(),
      availability: await this.getAvailabilityText(),
      sku: await this.getSku(),
      brand: await this.getBrand(),
      category: await this.getCategory(),
      tags: await this.getTags()
    };
  }

  async assertProductInStock(): Promise<void> {
    await expect(this.availability).toContainText(/in stock/i);
  }

  async assertProductOutOfStock(): Promise<void> {
    await expect(this.availability).toContainText(/out of stock/i);
  }

  async assertPrice(expectedPrice: number): Promise<void> {
    const actualPrice = await this.getProductPrice();
    expect(actualPrice).toBe(expectedPrice);
  }

  async assertTitle(expectedTitle: string): Promise<void> {
    await expect(this.productTitle).toHaveText(expectedTitle);
  }

  async assertAddToCartButtonEnabled(): Promise<void> {
    await expect(this.addToCartButton).toBeEnabled();
  }

  async assertAddToCartButtonDisabled(): Promise<void> {
    await expect(this.addToCartButton).toBeDisabled();
  }

  async waitForProductDetailsToLoad(): Promise<void> {
    await this.productTitle.waitFor({ state: 'visible', timeout: 10000 });
    await this.productPrice.waitFor({ state: 'visible' });
  }

  async scrollToAddToCartSection(): Promise<void> {
    await this.addToCartButton.scrollIntoViewIfNeeded();
  }

  async getSocialShareLinks(): Promise<{ name: string; url: string }[]> {
    const shareLinks = await this.page.locator('[data-testid="share"], .share-links a, .social-share a').all();
    const links: { name: string; url: string }[] = [];
    
    for (const link of shareLinks) {
      const href = await link.getAttribute('href');
      const name = await link.getAttribute('aria-label') || (await link.textContent()) || 'unknown';
      if (href) {
        links.push({ name: name.trim(), url: href });
      }
    }
    
    return links;
  }

  async writeReview(rating: number, title: string, review: string): Promise<void> {
    const starRating = this.page.locator(`.star-rating button, [data-rating="${rating}"]`).first();
    const reviewTitle = this.page.locator('input[name="review-title"], #review-title').first();
    const reviewText = this.page.locator('textarea[name="review-text"], #review-text, textarea').first();
    const submitButton = this.page.locator('button[type="submit"]:has-text("Submit"), button:has-text("Post Review")').first();
    
    await starRating.click();
    await reviewTitle.fill(title);
    await reviewText.fill(review);
    await submitButton.click();
  }
}
