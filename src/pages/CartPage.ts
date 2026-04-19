import { BasePage } from './BasePage';
import { Locator, Page, expect } from '@playwright/test';

export class CartPage extends BasePage {
  private readonly cartItems: Locator;
  private readonly emptyCartMessage: Locator;
  private readonly cartTotal: Locator;
  private readonly subtotal: Locator;
  private readonly tax: Locator;
  private readonly shipping: Locator;
  private readonly discount: Locator;
  private readonly checkoutButton: Locator;
  private readonly continueShoppingButton: Locator;
  private readonly clearCartButton: Locator;
  private readonly applyCouponInput: Locator;
  private readonly applyCouponButton: Locator;
  private readonly couponMessage: Locator;
  private readonly cartIcon: Locator;
  private readonly cartBadge: Locator;
  private readonly itemQuantity: Locator;
  private readonly itemPrice: Locator;
  private readonly itemTotal: Locator;
  private readonly removeItemButton: Locator;
  private readonly productImage: Locator;
  private readonly productName: Locator;
  private readonly estimatedDelivery: Locator;
  private readonly saveForLaterButton: Locator;
  private readonly wishlistButton: Locator;
  private readonly moveToCartButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.locator('[data-testid="cart-item"], .cart-item, .cart-product');
    this.emptyCartMessage = page.locator('[data-testid="empty-cart"], .empty-cart, .cart-empty, p:has-text("empty")');
    this.cartTotal = page.locator('[data-testid="cart-total"], .cart-total, .total, [class*="total"]').first();
    this.subtotal = page.locator('[data-testid="subtotal"], .subtotal, .cart-subtotal').first();
    this.tax = page.locator('[data-testid="tax"], .tax, .cart-tax').first();
    this.shipping = page.locator('[data-testid="shipping"], .shipping, .cart-shipping').first();
    this.discount = page.locator('[data-testid="discount"], .discount, .cart-discount, .coupon-discount').first();
    this.checkoutButton = page.locator('[data-testid="checkout-button"], button:has-text("Checkout"), a:has-text("Checkout"), .checkout-btn').first();
    this.continueShoppingButton = page.locator('[data-testid="continue-shopping"], button:has-text("Continue Shopping"), a:has-text("Continue Shopping")').first();
    this.clearCartButton = page.locator('[data-testid="clear-cart"], button:has-text("Clear Cart"), .clear-cart');
    this.applyCouponInput = page.locator('[data-testid="coupon-input"], input[name="coupon"], input[placeholder*="coupon" i]').first();
    this.applyCouponButton = page.locator('[data-testid="apply-coupon"], button:has-text("Apply"), .apply-coupon').first();
    this.couponMessage = page.locator('[data-testid="coupon-message"], .coupon-message, .coupon-alert');
    this.cartIcon = page.locator('[data-testid="cart-icon"], .cart-icon, a[href*="cart"]').first();
    this.cartBadge = page.locator('[data-testid="cart-badge"], .cart-badge, .cart-count');
    this.itemQuantity = page.locator('input[name*="quantity"], [data-testid="quantity-input"]');
    this.itemPrice = page.locator('.item-price, [class*="price"]');
    this.itemTotal = page.locator('.item-total, [class*="total"]');
    this.removeItemButton = page.locator('[data-testid="remove-item"], button:has-text("Remove"), .remove-item, button[aria-label*="remove" i]');
    this.productImage = page.locator('.cart-item-image img, .product-image img, [class*="cart"] img');
    this.productName = page.locator('.cart-item-name, .product-name, [class*="cart"] h3, [class*="cart"] h4');
    this.estimatedDelivery = page.locator('[data-testid="estimated-delivery"], .estimated-delivery, .delivery-date');
    this.saveForLaterButton = page.locator('[data-testid="save-for-later"], button:has-text("Save for Later"), .save-for-later');
    this.wishlistButton = page.locator('[data-testid="add-to-wishlist"], button:has-text("Add to Wishlist"), .add-to-wishlist');
    this.moveToCartButton = page.locator('[data-testid="move-to-cart"], button:has-text("Move to Cart"), .move-to-cart');
  }

  async getCartItemsCount(): Promise<number> {
    return await this.cartItems.count();
  }

  async isCartEmpty(): Promise<boolean> {
    return await this.emptyCartMessage.isVisible();
  }

  async waitForCartToLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
    await this.cartItems.first().waitFor({ state: 'visible', timeout: 5000 }).catch(() => {
      // Cart might be empty, check for empty message
    });
  }

  async getCartTotal(): Promise<number> {
    const totalText = await this.cartTotal.textContent();
    return this.parsePrice(totalText || '0');
  }

  async getSubtotal(): Promise<number> {
    const subtotalText = await this.subtotal.textContent();
    return this.parsePrice(subtotalText || '0');
  }

  async getTax(): Promise<number> {
    const taxText = await this.tax.textContent();
    return this.parsePrice(taxText || '0');
  }

  async getShippingCost(): Promise<number> {
    const shippingText = await this.shipping.textContent();
    if (shippingText?.toLowerCase().includes('free')) return 0;
    return this.parsePrice(shippingText || '0');
  }

  async getDiscount(): Promise<number> {
    const discountText = await this.discount.textContent();
    return this.parsePrice(discountText || '0');
  }

  async getItemQuantity(itemIndex: number): Promise<number> {
    const quantityInput = this.itemQuantity.nth(itemIndex);
    const value = await quantityInput.inputValue();
    return parseInt(value || '1', 10);
  }

  async setItemQuantity(itemIndex: number, quantity: number): Promise<void> {
    const quantityInput = this.itemQuantity.nth(itemIndex);
    await quantityInput.clear();
    await quantityInput.fill(String(quantity));
    await this.page.waitForTimeout(500);
  }

  async increaseItemQuantity(itemIndex: number, times: number = 1): Promise<void> {
    const increaseButton = this.page.locator('[data-testid="increase-quantity"], button:has-text("+")').nth(itemIndex);
    for (let i = 0; i < times; i++) {
      await increaseButton.click();
      await this.page.waitForTimeout(200);
    }
  }

  async decreaseItemQuantity(itemIndex: number, times: number = 1): Promise<void> {
    const decreaseButton = this.page.locator('[data-testid="decrease-quantity"], button:has-text("-")').nth(itemIndex);
    for (let i = 0; i < times; i++) {
      await decreaseButton.click();
      await this.page.waitForTimeout(200);
    }
  }

  async removeItem(itemIndex: number): Promise<void> {
    const removeButton = this.removeItemButton.nth(itemIndex);
    await removeButton.click();
    await this.page.waitForTimeout(500);
  }

  async getItemPrice(itemIndex: number): Promise<number> {
    const priceElement = this.itemPrice.nth(itemIndex);
    const priceText = await priceElement.textContent();
    return this.parsePrice(priceText || '0');
  }

  async getItemTotal(itemIndex: number): Promise<number> {
    const totalElement = this.itemTotal.nth(itemIndex);
    const totalText = await totalElement.textContent();
    return this.parsePrice(totalText || '0');
  }

  async getProductName(itemIndex: number): Promise<string> {
    const nameElement = this.productName.nth(itemIndex);
    return (await nameElement.textContent()) || '';
  }

  async getProductImage(itemIndex: number): Promise<string | null> {
    const imageElement = this.productImage.nth(itemIndex);
    return await imageElement.getAttribute('src');
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
    await this.waitForURL(/checkout/i);
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async clearCart(): Promise<void> {
    if (await this.clearCartButton.isVisible()) {
      await this.clearCartButton.click();
      await this.page.waitForTimeout(500);
    }
  }

  async applyCoupon(couponCode: string): Promise<void> {
    await this.applyCouponInput.fill(couponCode);
    await this.applyCouponButton.click();
    await this.page.waitForTimeout(500);
  }

  async getCouponMessage(): Promise<string> {
    return (await this.couponMessage.textContent()) || '';
  }

  async isCouponApplied(): Promise<boolean> {
    const message = await this.getCouponMessage();
    return message.toLowerCase().includes('applied') || message.toLowerCase().includes('success');
  }

  async isCouponInvalid(): Promise<boolean> {
    const message = await this.getCouponMessage();
    return message.toLowerCase().includes('invalid') || message.toLowerCase().includes('not found') || message.toLowerCase().includes('expired');
  }

  async saveItemForLater(itemIndex: number): Promise<void> {
    const saveButton = this.saveForLaterButton.nth(itemIndex);
    await saveButton.click();
    await this.page.waitForTimeout(500);
  }

  async addItemToWishlist(itemIndex: number): Promise<void> {
    const wishlistButton = this.wishlistButton.nth(itemIndex);
    await wishlistButton.click();
    await this.page.waitForTimeout(500);
  }

  async moveItemToCart(itemIndex: number): Promise<void> {
    const moveButton = this.moveToCartButton.nth(itemIndex);
    await moveButton.click();
    await this.page.waitForTimeout(500);
  }

  async clickProductLink(itemIndex: number): Promise<void> {
    const productLink = this.productName.nth(itemIndex);
    await productLink.click();
  }

  async getEstimatedDelivery(): Promise<string> {
    return (await this.estimatedDelivery.textContent()) || '';
  }

  async calculateExpectedTotal(): Promise<number> {
    const itemsCount = await this.getCartItemsCount();
    let subtotal = 0;
    
    for (let i = 0; i < itemsCount; i++) {
      const quantity = await this.getItemQuantity(i);
      const price = await this.getItemPrice(i);
      subtotal += price * quantity;
    }
    
    return subtotal;
  }

  async assertCartTotalMatches(): Promise<void> {
    const expectedTotal = await this.calculateExpectedTotal();
    const actualTotal = await this.getCartTotal();
    expect(actualTotal).toBe(expectedTotal);
  }

  async assertItemQuantity(itemIndex: number, expectedQuantity: number): Promise<void> {
    const actualQuantity = await this.getItemQuantity(itemIndex);
    expect(actualQuantity).toBe(expectedQuantity);
  }

  async assertItemRemoved(itemIndex: number): Promise<void> {
    const itemsCount = await this.getCartItemsCount();
    expect(itemsCount).toBeLessThan(itemIndex + 1);
  }

  async assertEmptyCart(): Promise<void> {
    await expect(this.emptyCartMessage).toBeVisible();
    await expect(this.cartItems.first()).not.toBeVisible();
  }

  async assertCartNotEmpty(): Promise<void> {
    await expect(this.cartItems.first()).toBeVisible();
    await expect(this.emptyCartMessage).not.toBeVisible();
  }

  async assertCartTotal(expectedTotal: number): Promise<void> {
    const actualTotal = await this.getCartTotal();
    expect(actualTotal).toBe(expectedTotal);
  }

  async assertSubtotalCorrect(): Promise<void> {
    const expectedSubtotal = await this.calculateExpectedTotal();
    const actualSubtotal = await this.getSubtotal();
    expect(actualSubtotal).toBe(expectedSubtotal);
  }

  async assertDiscountApplied(): Promise<void> {
    const discount = await this.getDiscount();
    expect(discount).toBeGreaterThan(0);
  }

  async assertShippingFree(): Promise<void> {
    const shippingText = await this.shipping.textContent();
    expect(shippingText?.toLowerCase()).toContain('free');
  }

  async assertCheckoutButtonEnabled(): Promise<void> {
    await expect(this.checkoutButton).toBeEnabled();
  }

  async assertCheckoutButtonVisible(): Promise<void> {
    await expect(this.checkoutButton).toBeVisible();
  }

  async getCartBadgeCount(): Promise<number> {
    const badge = this.cartBadge;
    if (await badge.isVisible()) {
      const text = await badge.textContent();
      return parseInt(text || '0', 10);
    }
    return 0;
  }

  async getAllCartItems(): Promise<Array<{
    name: string;
    price: number;
    quantity: number;
    total: number;
    image: string | null;
  }>> {
    const itemsCount = await this.getCartItemsCount();
    const items: Array<{
      name: string;
      price: number;
      quantity: number;
      total: number;
      image: string | null;
    }> = [];
    
    for (let i = 0; i < itemsCount; i++) {
      items.push({
        name: await this.getProductName(i),
        price: await this.getItemPrice(i),
        quantity: await this.getItemQuantity(i),
        total: await this.getItemTotal(i),
        image: await this.getProductImage(i)
      });
    }
    
    return items;
  }

  async waitForItemToBeRemoved(itemIndex: number): Promise<void> {
    await this.page.waitForTimeout(1000);
  }

  async updateItemAndVerify(itemIndex: number, newQuantity: number): Promise<void> {
    await this.setItemQuantity(itemIndex, newQuantity);
    await this.page.waitForTimeout(1000);
    const updatedQuantity = await this.getItemQuantity(itemIndex);
    expect(updatedQuantity).toBe(newQuantity);
  }
}
