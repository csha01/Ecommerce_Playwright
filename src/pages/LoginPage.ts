import { BasePage } from './BasePage';
import { Locator, Page, expect } from '@playwright/test';

export class LoginPage extends BasePage {
  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  private readonly confirmPasswordInput: Locator;
  private readonly usernameInput: Locator;
  private readonly loginButton: Locator;
  private readonly registerButton: Locator;
  private readonly forgotPasswordLink: Locator;
  private readonly rememberMeCheckbox: Locator;
  private readonly socialLoginButtons: Locator;
  private readonly registerLink: Locator;
  private readonly loginLink: Locator;
  private readonly errorMessage: Locator;
  private readonly successMessage: Locator;
  private readonly emailError: Locator;
  private readonly passwordError: Locator;
  private readonly pageTitle: Locator;
  private readonly logo: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('[data-testid="email"], input[type="email"], input[name="email"], input[id="email"], input[placeholder*="email" i]').first();
    this.passwordInput = page.locator('[data-testid="password"], input[type="password"], input[name="password"], input[id="password"]').first();
    this.confirmPasswordInput = page.locator('[data-testid="confirm-password"], input[name="confirmPassword"], input[id="confirmPassword"]').first();
    this.usernameInput = page.locator('[data-testid="username"], input[name="username"], input[id="username"]').first();
    this.loginButton = page.locator('[data-testid="login-button"], button:has-text("Log in"), button:has-text("Sign in"), button[type="submit"]').first();
    this.registerButton = page.locator('[data-testid="register-button"], button:has-text("Register"), button:has-text("Sign up"), button[type="submit"]').first();
    this.forgotPasswordLink = page.locator('[data-testid="forgot-password"], a:has-text("Forgot Password"), a:has-text("Forgot your password")').first();
    this.rememberMeCheckbox = page.locator('[data-testid="remember-me"], input[name="remember"], input[name="rememberMe"]').first();
    this.socialLoginButtons = page.locator('[data-testid*="social-login"], button[class*="social"], .social-login a');
    this.registerLink = page.locator('[data-testid="register-link"], a:has-text("Register"), a:has-text("Sign up"), a:has-text("Create Account")').first();
    this.loginLink = page.locator('[data-testid="login-link"], a:has-text("Log in"), a:has-text("Sign in"), a:has-text("Already have an account")').first();
    this.errorMessage = page.locator('[data-testid="error-message"], .error-message, .alert-error, .login-error');
    this.successMessage = page.locator('[data-testid="success-message"], .success-message, .alert-success');
    this.emailError = page.locator('[data-testid="email-error"], .email-error, input[name="email"] ~ .error');
    this.passwordError = page.locator('[data-testid="password-error"], .password-error, input[name="password"] ~ .error');
    this.pageTitle = page.locator('h1, h2');
    this.logo = page.locator('[data-testid="logo"], .logo, a[href="/"]').first();
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.waitForLoadState('networkidle');
  }

  async loginWithUsername(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.waitForLoadState('networkidle');
  }

  async register(email: string, password: string, confirmPassword?: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    
    if (confirmPassword) {
      await this.confirmPasswordInput.fill(confirmPassword);
    }
    
    await this.registerButton.click();
    await this.waitForLoadState('networkidle');
  }

  async clickForgotPassword(): Promise<void> {
    await this.forgotPasswordLink.click();
  }

  async clickRegister(): Promise<void> {
    await this.registerLink.click();
  }

  async clickLogin(): Promise<void> {
    await this.loginLink.click();
  }

  async checkRememberMe(): Promise<void> {
    await this.rememberMeCheckbox.check();
  }

  async uncheckRememberMe(): Promise<void> {
    await this.rememberMeCheckbox.uncheck();
  }

  async isRememberMeChecked(): Promise<boolean> {
    return await this.rememberMeCheckbox.isChecked();
  }

  async loginWithGoogle(): Promise<void> {
    const googleButton = this.socialLoginButtons.filter({ hasText: /google/i }).first();
    await googleButton.click();
  }

  async loginWithFacebook(): Promise<void> {
    const facebookButton = this.socialLoginButtons.filter({ hasText: /facebook/i }).first();
    await facebookButton.click();
  }

  async loginWithTwitter(): Promise<void> {
    const twitterButton = this.socialLoginButtons.filter({ hasText: /twitter/i }).first();
    await twitterButton.click();
  }

  async getErrorMessage(): Promise<string> {
    return (await this.errorMessage.textContent()) || '';
  }

  async getSuccessMessage(): Promise<string> {
    return (await this.successMessage.textContent()) || '';
  }

  async getEmailError(): Promise<string> {
    return (await this.emailError.textContent()) || '';
  }

  async getPasswordError(): Promise<string> {
    return (await this.passwordError.textContent()) || '';
  }

  async hasError(): Promise<boolean> {
    return await this.errorMessage.isVisible();
  }

  async hasSuccess(): Promise<boolean> {
    return await this.successMessage.isVisible();
  }

  async isLoginFormVisible(): Promise<boolean> {
    return await this.loginButton.isVisible();
  }

  async isRegisterFormVisible(): Promise<boolean> {
    return await this.registerButton.isVisible();
  }

  async clearEmail(): Promise<void> {
    await this.emailInput.clear();
  }

  async clearPassword(): Promise<void> {
    await this.passwordInput.clear();
  }

  async getPageTitle(): Promise<string> {
    return (await this.pageTitle.textContent()) || '';
  }

  async assertLoginPage(): Promise<void> {
    await expect(this.loginButton).toBeVisible();
    await expect(this.emailInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
  }

  async assertRegisterPage(): Promise<void> {
    await expect(this.registerButton).toBeVisible();
    await expect(this.emailInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
  }

  async assertInvalidCredentialsError(): Promise<void> {
    await expect(this.errorMessage).toContainText(/invalid|incorrect|wrong/i);
  }

  async assertEmailRequired(): Promise<void> {
    await expect(this.emailError).toContainText(/required|email/i);
  }

  async assertPasswordRequired(): Promise<void> {
    await expect(this.passwordError).toContainText(/required|password/i);
  }

  async assertEmailInvalid(): Promise<void> {
    await expect(this.emailError).toContainText(/invalid|valid email/i);
  }

  async assertPasswordTooShort(): Promise<void> {
    await expect(this.passwordError).toContainText(/too short|minimum/i);
  }

  async assertPasswordMismatch(): Promise<void> {
    await expect(this.passwordError).toContainText(/match|mismatch/i);
  }

  async assertLoginButtonDisabled(): Promise<void> {
    await expect(this.loginButton).toBeDisabled();
  }

  async assertLoginButtonEnabled(): Promise<void> {
    await expect(this.loginButton).toBeEnabled();
  }

  async waitForLoginForm(): Promise<void> {
    await this.loginButton.waitFor({ state: 'visible', timeout: 10000 });
  }

  async waitForLoginToComplete(): Promise<void> {
    await this.page.waitForURL(/^(?!.*(login|signin)).*$/i, { timeout: 10000 });
  }

  async fillLoginForm(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }

  async submitLoginForm(): Promise<void> {
    await this.loginButton.click();
    await this.waitForLoginToComplete();
  }

  async clickLogo(): Promise<void> {
    await this.logo.click();
  }

  async getSocialLoginCount(): Promise<number> {
    return await this.socialLoginButtons.count();
  }

  async isForgotPasswordVisible(): Promise<boolean> {
    return await this.forgotPasswordLink.isVisible();
  }

  async isRememberMeVisible(): Promise<boolean> {
    return await this.rememberMeCheckbox.isVisible();
  }

  async getInputValue(input: 'email' | 'password' | 'username'): Promise<string> {
    const inputs: Record<'email' | 'password' | 'username', Locator> = {
      email: this.emailInput,
      password: this.passwordInput,
      username: this.usernameInput
    };
    
    return await inputs[input].inputValue();
  }

  async pressEnterOnPassword(): Promise<void> {
    await this.passwordInput.press('Enter');
  }

  async pressTab(): Promise<void> {
    await this.passwordInput.press('Tab');
  }
}
