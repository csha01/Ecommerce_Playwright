# Quick Reference Guide

## Common Commands

```bash
# Install dependencies
npm install

# Install browsers
npx playwright install
npx playwright install chromium
npx playwright install firefox
npx playwright install webkit

# Run tests
npm test                              # Run all tests
npm run test:headed                   # Run in headed mode
npm run test:debug                    # Debug mode
npm run test:ui                       # UI mode
npm run test:chromium                 # Chromium only
npm run test:firefox                  # Firefox only
npm run test:safari                   # Safari only
npm run test:parallel                 # Parallel execution
npm run test:grep "login"            # Run tests matching "login"

# Reports
npm run report                        # View HTML report
npm run report:generate               # Generate Allure report

# Code quality
npm run lint                          # Run ESLint
npm run lint:fix                      # Fix ESLint issues
npm run format                        # Format code
npm run clean                         # Clean test results

# Other
npm run test:list                     # List all tests
npm run test:trace                    # Show trace viewer
```

## Test Structure

```typescript
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Feature', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.navigateTo('/');
  });

  test('should do something', async ({ page }) => {
    await expect(page).toHaveTitle(/expected/i);
  });

  test.afterEach(async ({ page }) => {
    await page.context().clearCookies();
  });
});
```

## Using Page Objects

```typescript
// Create page object
const homePage = new HomePage(page);

// Navigate
await homePage.navigateTo('/');
await homePage.navigateTo('/products');

// Search
await homePage.searchForProduct('laptop');
await homePage.searchForProductAndSelectFirst('phone');

// Cart
await homePage.addProductToCart(0);
await homePage.openCart();
await homePage.getCartBadgeCount();

// Assertions
await homePage.assertSearchResultsVisible();
await homePage.assertCartBadgeUpdated(3);
```

## Common Assertions

```typescript
// Basic assertions
await expect(page).toHaveTitle(/title/i);
await expect(page).toHaveURL(/url/i);
await expect(locator).toBeVisible();
await expect(locator).toHaveText('text');
await expect(locator).toHaveValue('value');
await expect(locator).toBeEnabled();
await expect(locator).toBeDisabled();
await expect(locator).toBeChecked();

// Advanced
await expect(locator).toHaveCount(5);
await expect(locator).toHaveAttribute('href', /pattern/i);
await expect(locator).toHaveClass(/className/i);

// Negative
await expect(locator).not.toBeVisible();
await expect(locator).not.toHaveText('text');
```

## Waiting Strategies

```typescript
// Auto-wait (recommended)
await page.click('button');

// Explicit wait
await page.waitForSelector('element', { state: 'visible' });
await page.waitForURL(/pattern/i);
await page.waitForLoadState('networkidle');

// Timeout
await page.click('button', { timeout: 5000 });

// Wait for navigation
await Promise.all([
  page.waitForNavigation(),
  page.click('button')
]);
```

## Working with Forms

```typescript
// Fill inputs
await page.fill('input[name="email"]', 'test@example.com');
await page.fill('input[name="password"]', 'password123');

// Select dropdown
await page.selectOption('select[name="country"]', 'US');

// Check/uncheck
await page.check('input[type="checkbox"]');
await page.uncheck('input[type="checkbox"]');

// Submit
await page.click('button[type="submit"]');
await page.press('input[name="email"]', 'Enter');
```

## Working with Elements

```typescript
// Click
await page.click('button');
await page.dblclick('button');
await page.click('button', { button: 'right' });

// Hover
await page.hover('button');

// Drag and drop
await page.dragAndDrop('.source', '.target');

// Upload file
await page.setInputFiles('input[type="file"]', 'path/to/file');

// Type
await page.type('input', 'text', { delay: 100 });
```

## Taking Screenshots

```typescript
// Full page screenshot
await page.screenshot({ fullPage: true, path: 'screenshot.png' });

// Element screenshot
await page.locator('.element').screenshot({ path: 'element.png' });

// Screenshot with name based on test
test('example', async ({ page, testInfo }) => {
  await page.goto('/');
  await page.screenshot({ 
    fullPage: true, 
    path: `${testInfo.title}-${Date.now()}.png` 
  });
});
```

## Handling Dialogs

```typescript
// Alert dialog
page.on('dialog', async dialog => {
  console.log(dialog.message());
  await dialog.accept();
  // or await dialog.dismiss();
});

// File upload
page.on('filechooser', async fileChooser => {
  await fileChooser.setFiles('path/to/file');
});
```

## Debugging

```bash
# Debug mode
npm run test:debug

# Headless mode off
npm run test:headed

# UI mode
npm run test:ui

# Pause on failure
npx playwright test --pause-on-failure

# Show trace
npx playwright show-trace trace.zip
```

## Test Data

```typescript
import { testData } from '../utils/testData';
import { credentials } from '../utils/testData';

// Use in tests
test('login', async ({ page }) => {
  await page.fill('#user-name', credentials.standard.username);
  await page.fill('#password', credentials.standard.password);
});

// Generate random data
const user = testData.generateRandomUser();
const product = testData.generateRandomProduct();
const card = testData.generateRandomCard();
```

## Environment Variables

```bash
# .env file
BASE_URL=https://www.saucedemo.com
CI=false
NODE_ENV=development

# CLI
BASE_URL=https://staging.example.com npm test

# In code
process.env.BASE_URL
```

## CI/CD

```yaml
# GitHub Actions example
- name: Run tests
  run: npm test
  env:
    CI: true
    BASE_URL: ${{ secrets.BASE_URL }}
```

## Troubleshooting

### Test times out
```typescript
await page.click('button', { timeout: 10000 });
```

### Element not found
- Check if element is in shadow DOM
- Check if element is in iframe
- Use data-testid attributes
- Update selectors

### Flaky tests
```typescript
test.setTimeout(30000);
await page.waitForLoadState('networkidle');
```

### Browser not installed
```bash
npx playwright install --with-deps
```

## File Locations

- Tests: `src/tests/`
- Pages: `src/pages/`
- Utils: `src/utils/`
- Fixtures: `src/fixtures/`
- Reports: `reports/`
- Test results: `test-results/`

## VS Code Extensions

- Playwright Test for VSCode
- ESLint
- Prettier
- TypeScript Hero

## Resources

- [Playwright Docs](https://playwright.dev/docs/intro)
- [Playwright API](https://playwright.dev/docs/api/class-page)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)
- [Allure Reports](https://allurereport.org/docs/)
