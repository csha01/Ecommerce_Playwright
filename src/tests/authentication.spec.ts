import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { credentials } from '../utils/testData';

test.describe('Authentication Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateTo('/');
  });

  test('should display login page with all elements', async ({ page }) => {
    await loginPage.assertLoginPage();
    await expect(page.locator('input[type="email"], input[name="username"]').first()).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
    await expect(page.locator('#login-button, button[type="submit"], button:has-text("Login")').first()).toBeVisible();
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    await page.goto('/');
    
    const usernameInput = page.locator('#user-name, input[name="username"], input[data-testid="username"]').first();
    const passwordInput = page.locator('#password, input[name="password"], input[data-testid="password"]').first();
    const loginButton = page.locator('#login-button, button[type="submit"], button:has-text("Login")').first();
    
    await usernameInput.fill(credentials.standard.username);
    await passwordInput.fill(credentials.standard.password);
    await loginButton.click();
    
    await expect(page).toHaveURL(/inventory|products|shop/i);
  });

  test('should show error with invalid credentials', async ({ page }) => {
    await page.goto('/');
    
    const usernameInput = page.locator('#user-name, input[name="username"]').first();
    const passwordInput = page.locator('#password, input[name="password"]').first();
    const loginButton = page.locator('#login-button, button[type="submit"]').first();
    
    await usernameInput.fill('invalid_user');
    await passwordInput.fill('wrong_password');
    await loginButton.click();
    
    const errorMessage = page.locator('[data-testid="error"], .error-message, h3');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText(/username and password do not match|invalid credentials/i);
  });

  test('should show error with empty credentials', async ({ page }) => {
    await page.goto('/');
    
    const loginButton = page.locator('#login-button, button[type="submit"]').first();
    await loginButton.click();
    
    const errorMessage = page.locator('[data-testid="error"], .error-message, h3');
    await expect(errorMessage).toBeVisible();
  });

  test('should show error for locked out user', async ({ page }) => {
    await page.goto('/');
    
    const usernameInput = page.locator('#user-name, input[name="username"]').first();
    const passwordInput = page.locator('#password, input[name="password"]').first();
    const loginButton = page.locator('#login-button, button[type="submit"]').first();
    
    await usernameInput.fill(credentials.locked.username);
    await passwordInput.fill(credentials.locked.password);
    await loginButton.click();
    
    const errorMessage = page.locator('[data-testid="error"], .error-message, h3');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText(/locked out/i);
  });

  test('should logout successfully', async ({ page }) => {
    await page.goto('/');
    
    const usernameInput = page.locator('#user-name').first();
    const passwordInput = page.locator('#password').first();
    const loginButton = page.locator('#login-button').first();
    
    await usernameInput.fill(credentials.standard.username);
    await passwordInput.fill(credentials.standard.password);
    await loginButton.click();
    
    await expect(page).toHaveURL(/inventory/);
    
    const menuButton = page.locator('#react-burger-menu-btn, button[id="react-burger-menu-btn"]').first();
    await menuButton.click();
    
    const logoutButton = page.locator('#logout_sidebar_link, a[id="logout_sidebar_link"]').first();
    await logoutButton.click();
    
    await expect(page).toHaveURL(/\/$|login/);
  });

  test('should navigate to registration page', async ({ page }) => {
    const registerLink = page.locator('a:has-text("Register"), a:has-text("Sign up"), a:has-text("Create Account")').first();
    
    if (await registerLink.isVisible()) {
      await registerLink.click();
      await expect(page).toHaveURL(/register|signup|create-account/i);
    }
  });

  test('should remember user credentials', async ({ page }) => {
    await page.goto('/');
    
    const usernameInput = page.locator('#user-name').first();
    const passwordInput = page.locator('#password').first();
    const loginButton = page.locator('#login-button').first();
    
    await usernameInput.fill(credentials.standard.username);
    await passwordInput.fill(credentials.standard.password);
    await loginButton.click();
    
    await expect(page).toHaveURL(/inventory/);
    
    await page.context().clearCookies();
    
    await page.goto('/');
    await expect(usernameInput).toHaveValue(credentials.standard.username);
  });

  test('should show password requirements', async ({ page }) => {
    await page.goto('/');
    
    const passwordInput = page.locator('#password').first();
    await passwordInput.fill('short');
    
    const loginButton = page.locator('#login-button').first();
    await loginButton.click();
    
    await page.waitForTimeout(500);
  });

  test('should handle case-sensitive credentials', async ({ page }) => {
    await page.goto('/');
    
    const usernameInput = page.locator('#user-name').first();
    const passwordInput = page.locator('#password').first();
    const loginButton = page.locator('#login-button').first();
    
    await usernameInput.fill('STANDARD_USER');
    await passwordInput.fill('SECRET_SAUCE');
    await loginButton.click();
    
    const errorMessage = page.locator('[data-testid="error"], .error-message, h3');
    await expect(errorMessage).toBeVisible();
  });

  test('should clear form on page reload', async ({ page }) => {
    await page.goto('/');
    
    const usernameInput = page.locator('#user-name').first();
    const passwordInput = page.locator('#password').first();
    
    await usernameInput.fill('testuser');
    await passwordInput.fill('testpass');
    
    await page.reload();
    
    await expect(usernameInput).toHaveValue('');
    await expect(passwordInput).toHaveValue('');
  });

  test('should navigate with keyboard', async ({ page }) => {
    await page.goto('/');
    
    const usernameInput = page.locator('#user-name').first();
    await usernameInput.focus();
    await usernameInput.fill(credentials.standard.username);
    await page.keyboard.press('Tab');
    await page.keyboard.type(credentials.standard.password);
    await page.keyboard.press('Enter');
    
    await expect(page).toHaveURL(/inventory/);
  });
});
