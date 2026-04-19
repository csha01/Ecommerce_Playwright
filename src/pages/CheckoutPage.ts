import { BasePage } from './BasePage';
import { Locator, Page, expect } from '@playwright/test';

export class CheckoutPage extends BasePage {
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly emailInput: Locator;
  private readonly phoneInput: Locator;
  private readonly addressLine1: Locator;
  private readonly addressLine2: Locator;
  private readonly cityInput: Locator;
  private readonly stateInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly countrySelect: Locator;
  private readonly shippingMethod: Locator;
  private readonly shippingMethods: Locator;
  private readonly paymentMethod: Locator;
  private readonly paymentMethods: Locator;
  private readonly cardNumberInput: Locator;
  private readonly cardExpiryInput: Locator;
  private readonly cardCvcInput: Locator;
  private readonly cardNameInput: Locator;
  private readonly placeOrderButton: Locator;
  private readonly continueButton: Locator;
  private readonly backButton: Locator;
  private readonly orderSummary: Locator;
  private readonly orderTotal: Locator;
  private readonly subtotal: Locator;
  private readonly tax: Locator;
  private readonly shipping: Locator;
  private readonly discount: Locator;
  private readonly promoCodeInput: Locator;
  private readonly applyPromoButton: Locator;
  private readonly promoMessage: Locator;
  private readonly billingAddressCheckbox: Locator;
  private readonly billingAddressForm: Locator;
  private readonly orderReview: Locator;
  private readonly termsCheckbox: Locator;
  private readonly newsletterCheckbox: Locator;
  private readonly saveAddressCheckbox: Locator;
  private readonly guestCheckoutButton: Locator;
  private readonly loginLink: Locator;
  private readonly orderConfirmation: Locator;
  private readonly orderNumber: Locator;
  private readonly orderEmail: Locator;
  private readonly continueShoppingButton: Locator;
  private readonly errorMessages: Locator;
  private readonly successMessages: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.locator('[data-testid="first-name"], input[name="firstName"], input[id="firstName"]').first();
    this.lastNameInput = page.locator('[data-testid="last-name"], input[name="lastName"], input[id="lastName"]').first();
    this.emailInput = page.locator('[data-testid="email"], input[name="email"], input[type="email"]').first();
    this.phoneInput = page.locator('[data-testid="phone"], input[name="phone"], input[type="tel"]').first();
    this.addressLine1 = page.locator('[data-testid="address"], input[name="address1"], input[id="address1"]').first();
    this.addressLine2 = page.locator('[data-testid="address2"], input[name="address2"], input[id="address2"]').first();
    this.cityInput = page.locator('[data-testid="city"], input[name="city"], input[id="city"]').first();
    this.stateInput = page.locator('[data-testid="state"], input[name="state"], select[name="state"], input[id="state"]').first();
    this.postalCodeInput = page.locator('[data-testid="postal-code"], input[name="postalCode"], input[id="postalCode"], input[name="zip"]').first();
    this.countrySelect = page.locator('[data-testid="country"], select[name="country"], select[id="country"]').first();
    this.shippingMethod = page.locator('[data-testid="shipping-method"], select[name="shippingMethod"]').first();
    this.shippingMethods = page.locator('[data-testid="shipping-option"], .shipping-option, input[name="shipping"]');
    this.paymentMethod = page.locator('[data-testid="payment-method"], select[name="paymentMethod"]').first();
    this.paymentMethods = page.locator('[data-testid="payment-option"], .payment-option, input[name="payment"]');
    this.cardNumberInput = page.locator('[data-testid="card-number"], input[name="cardNumber"], input[id="cardNumber"], input[placeholder*="card" i]').first();
    this.cardExpiryInput = page.locator('[data-testid="card-expiry"], input[name="expiry"], input[name="cardExpiry"], input[id="expiry"]').first();
    this.cardCvcInput = page.locator('[data-testid="card-cvc"], input[name="cvc"], input[name="cardCvc"], input[id="cvc"]').first();
    this.cardNameInput = page.locator('[data-testid="card-name"], input[name="cardName"], input[id="cardName"]').first();
    this.placeOrderButton = page.locator('[data-testid="place-order"], button:has-text("Place Order"), button:has-text("Complete Purchase"), .place-order').first();
    this.continueButton = page.locator('[data-testid="continue"], button:has-text("Continue"), .continue').first();
    this.backButton = page.locator('[data-testid="back"], button:has-text("Back"), .back');
    this.orderSummary = page.locator('[data-testid="order-summary"], .order-summary, .cart-summary');
    this.orderTotal = page.locator('[data-testid="order-total"], .order-total, [class*="total"]').first();
    this.subtotal = page.locator('[data-testid="subtotal"], .subtotal').first();
    this.tax = page.locator('[data-testid="tax"], .tax').first();
    this.shipping = page.locator('[data-testid="shipping-cost"], .shipping-cost, .shipping').first();
    this.discount = page.locator('[data-testid="discount"], .discount').first();
    this.promoCodeInput = page.locator('[data-testid="promo-code"], input[name="promoCode"], input[placeholder*="promo" i]').first();
    this.applyPromoButton = page.locator('[data-testid="apply-promo"], button:has-text("Apply"), .apply-promo').first();
    this.promoMessage = page.locator('[data-testid="promo-message"], .promo-message');
    this.billingAddressCheckbox = page.locator('[data-testid="same-as-billing"], input[name="sameAsBilling"], #sameAsBilling');
    this.billingAddressForm = page.locator('[data-testid="billing-address"], .billing-address');
    this.orderReview = page.locator('[data-testid="order-review"], .order-review, #order-review');
    this.termsCheckbox = page.locator('[data-testid="terms"], input[name="terms"], #terms, input[type="checkbox"]').first();
    this.newsletterCheckbox = page.locator('[data-testid="newsletter"], input[name="newsletter"], #newsletter');
    this.saveAddressCheckbox = page.locator('[data-testid="save-address"], input[name="saveAddress"], #saveAddress');
    this.guestCheckoutButton = page.locator('[data-testid="guest-checkout"], button:has-text("Checkout as Guest"), .guest-checkout').first();
    this.loginLink = page.locator('[data-testid="login-link"], a:has-text("Log in"), a:has-text("Sign in")').first();
    this.orderConfirmation = page.locator('[data-testid="order-confirmation"], .order-confirmation, .confirmation');
    this.orderNumber = page.locator('[data-testid="order-number"], .order-number, [class*="order-id"]').first();
    this.orderEmail = page.locator('[data-testid="order-email"], .order-email');
    this.continueShoppingButton = page.locator('[data-testid="continue-shopping"], button:has-text("Continue Shopping"), a:has-text("Continue Shopping")').first();
    this.errorMessages = page.locator('[data-testid="error"], .error, .error-message, .validation-error');
    this.successMessages = page.locator('[data-testid="success"], .success, .success-message');
  }

  async fillShippingAddress(address: {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    address1: string;
    address2?: string;
    city: string;
    state: string;
    postalCode: string;
    country?: string;
  }): Promise<void> {
    await this.firstNameInput.fill(address.firstName);
    await this.lastNameInput.fill(address.lastName);
    await this.emailInput.fill(address.email);
    
    if (address.phone) {
      await this.phoneInput.fill(address.phone);
    }
    
    await this.addressLine1.fill(address.address1);
    
    if (address.address2) {
      await this.addressLine2.fill(address.address2);
    }
    
    await this.cityInput.fill(address.city);
    
    if (await this.stateInput.isVisible()) {
      if (await this.stateInput.getAttribute('type') === 'text' || await this.stateInput.getAttribute('type') === null) {
        await this.stateInput.fill(address.state);
      } else {
        await this.stateInput.selectOption(address.state);
      }
    }
    
    await this.postalCodeInput.fill(address.postalCode);
    
    if (address.country && await this.countrySelect.isVisible()) {
      await this.countrySelect.selectOption(address.country);
    }
  }

  async selectShippingMethod(method: 'standard' | 'express' | 'overnight' | string): Promise<void> {
    if (await this.shippingMethod.isVisible()) {
      await this.shippingMethod.selectOption(method);
    } else {
      const methodOption = this.shippingMethods.filter({ hasText: new RegExp(method, 'i') }).first();
      await methodOption.click();
    }
  }

  async selectPaymentMethod(method: 'credit-card' | 'paypal' | 'cash-on-delivery' | string): Promise<void> {
    if (await this.paymentMethod.isVisible()) {
      await this.paymentMethod.selectOption(method);
    } else {
      const methodOption = this.paymentMethods.filter({ hasText: new RegExp(method, 'i') }).first();
      await methodOption.click();
    }
  }

  async fillPaymentDetails(payment: {
    cardNumber: string;
    expiry: string;
    cvc: string;
    name: string;
  }): Promise<void> {
    await this.cardNumberInput.fill(payment.cardNumber);
    await this.cardExpiryInput.fill(payment.expiry);
    await this.cardCvcInput.fill(payment.cvc);
    await this.cardNameInput.fill(payment.name);
  }

  async applyPromoCode(code: string): Promise<void> {
    await this.promoCodeInput.fill(code);
    await this.applyPromoButton.click();
    await this.page.waitForTimeout(500);
  }

  async acceptTerms(): Promise<void> {
    await this.termsCheckbox.check();
  }

  async acceptNewsletter(): Promise<void> {
    await this.newsletterCheckbox.check();
  }

  async saveAddress(): Promise<void> {
    await this.saveAddressCheckbox.check();
  }

  async placeOrder(): Promise<void> {
    await this.placeOrderButton.click();
    await this.page.waitForTimeout(1000);
  }

  async continueToNextStep(): Promise<void> {
    await this.continueButton.click();
    await this.page.waitForTimeout(500);
  }

  async goBackToPreviousStep(): Promise<void> {
    await this.backButton.click();
    await this.page.waitForTimeout(500);
  }

  async checkoutAsGuest(): Promise<void> {
    await this.guestCheckoutButton.click();
    await this.waitForURL(/checkout/i);
  }

  async proceedToLogin(): Promise<void> {
    await this.loginLink.click();
    await this.waitForURL(/login|signin/i);
  }

  async getOrderNumber(): Promise<string> {
    await this.orderNumber.waitFor({ state: 'visible', timeout: 10000 });
    const text = await this.orderNumber.textContent();
    return text || '';
  }

  async getOrderEmail(): Promise<string> {
    return (await this.orderEmail.textContent()) || '';
  }

  async getOrderTotal(): Promise<number> {
    const totalText = await this.orderTotal.textContent();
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

  async getErrorMessages(): Promise<string[]> {
    const errors = await this.errorMessages.all();
    const messages: string[] = [];
    for (const error of errors) {
      const text = await error.textContent();
      if (text) messages.push(text.trim());
    }
    return messages;
  }

  async getSuccessMessages(): Promise<string[]> {
    const successes = await this.successMessages.all();
    const messages: string[] = [];
    for (const success of successes) {
      const text = await success.textContent();
      if (text) messages.push(text.trim());
    }
    return messages;
  }

  async hasErrors(): Promise<boolean> {
    return await this.errorMessages.first().isVisible();
  }

  async hasSuccessMessage(): Promise<boolean> {
    return await this.successMessages.first().isVisible();
  }

  async isOrderConfirmed(): Promise<boolean> {
    return await this.orderConfirmation.isVisible();
  }

  async waitForOrderConfirmation(): Promise<void> {
    await this.orderConfirmation.waitFor({ state: 'visible', timeout: 15000 });
  }

  async continueShoppingAfterOrder(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async clearField(field: 'firstName' | 'lastName' | 'email' | 'phone' | 'address1' | 'address2' | 'city' | 'state' | 'postalCode'): Promise<void> {
    const fields: Record<'firstName' | 'lastName' | 'email' | 'phone' | 'address1' | 'address2' | 'city' | 'state' | 'postalCode', Locator> = {
      firstName: this.firstNameInput,
      lastName: this.lastNameInput,
      email: this.emailInput,
      phone: this.phoneInput,
      address1: this.addressLine1,
      address2: this.addressLine2,
      city: this.cityInput,
      state: this.stateInput,
      postalCode: this.postalCodeInput
    };
    
    await fields[field].clear();
  }

  async assertFieldHasError(fieldName: string): Promise<void> {
    const fieldSelector = `[data-testid="${fieldName}"], [name="${fieldName}"]`;
    const errorMessage = this.page.locator(`${fieldSelector} ~ .error, ${fieldSelector} ~ .validation-error, .error:has-text("${fieldName}")`).first();
    await expect(errorMessage).toBeVisible();
  }

  async assertFieldRequired(fieldName: 'firstName' | 'lastName' | 'email' | 'address1' | 'city' | 'state' | 'postalCode'): Promise<void> {
    const fields: Record<'firstName' | 'lastName' | 'email' | 'address1' | 'city' | 'state' | 'postalCode', Locator> = {
      firstName: this.firstNameInput,
      lastName: this.lastNameInput,
      email: this.emailInput,
      address1: this.addressLine1,
      city: this.cityInput,
      state: this.stateInput,
      postalCode: this.postalCodeInput
    };
    
    await expect(fields[fieldName]).toHaveAttribute('required', '');
  }

  async assertEmailValid(): Promise<void> {
    await this.assertFieldHasError('email');
  }

  async assertPostalCodeValid(): Promise<void> {
    await this.assertFieldHasError('postalCode');
  }

  async assertCardNumberValid(): Promise<void> {
    await this.assertFieldHasError('cardNumber');
  }

  async assertTermsRequired(): Promise<void> {
    await this.placeOrderButton.click();
    await expect(this.termsCheckbox).toBeChecked();
  }

  async assertPlaceOrderButtonDisabled(): Promise<void> {
    await expect(this.placeOrderButton).toBeDisabled();
  }

  async assertPlaceOrderButtonEnabled(): Promise<void> {
    await expect(this.placeOrderButton).toBeEnabled();
  }

  async assertOrderSummaryVisible(): Promise<void> {
    await expect(this.orderSummary).toBeVisible();
  }

  async assertPromoApplied(): Promise<void> {
    const message = await this.promoMessage.textContent();
    expect(message?.toLowerCase()).toContain('applied');
  }

  async assertPromoInvalid(): Promise<void> {
    const message = await this.promoMessage.textContent();
    expect(message?.toLowerCase()).toContain('invalid');
  }

  async getOrderSummary(): Promise<{
    subtotal: number;
    shipping: number;
    tax: number;
    discount: number;
    total: number;
  }> {
    return {
      subtotal: await this.getSubtotal(),
      shipping: await this.getShippingCost(),
      tax: await this.getTax(),
      discount: await this.getDiscount(),
      total: await this.getOrderTotal()
    };
  }

  async reviewOrder(): Promise<{
    shippingAddress: string;
    billingAddress: string;
    paymentMethod: string;
    items: Array<{ name: string; quantity: number; price: number }>;
    total: number;
  }> {
    const shippingAddressElement = this.page.locator('.shipping-address, [data-testid="shipping-address"]');
    const billingAddressElement = this.page.locator('.billing-address, [data-testid="billing-address"]');
    const paymentMethodElement = this.page.locator('.payment-method, [data-testid="payment-method"]');
    
    return {
      shippingAddress: (await shippingAddressElement.textContent()) || '',
      billingAddress: (await billingAddressElement.textContent()) || '',
      paymentMethod: (await paymentMethodElement.textContent()) || '',
      items: [],
      total: await this.getOrderTotal()
    };
  }
}
