# Playwright Ecommerce Automation

A comprehensive Playwright automation project for ecommerce website testing.

## Features

- 🔐 Authentication Testing (Login, Logout, Registration)
- 🔍 Product Search & Filtering
- 🛒 Cart Management (Add, Remove, Update quantities)
- 💳 Checkout Flow (Guest & Registered user)
- 📱 Cross-browser Testing (Chrome, Firefox, Safari)
- 📱 Responsive Testing (Mobile, Tablet, Desktop)
- 📊 Rich Reporting (Allure + HTML)
- ⚡ Parallel Test Execution
- 🔄 Retry & Retry Logic
- 📸 Auto Screenshots & Videos
- 🎯 Page Object Model Pattern
- 🧹 ESLint & Prettier Integration
- 🚀 GitHub Actions CI/CD

## Tech Stack

- **Framework**: Playwright Test
- **Language**: TypeScript
- **Test Runner**: @playwright/test
- **Assertion**: Playwright built-in assertions
- **Reports**: Allure Reports, HTML Reports
- **Linting**: ESLint
- **Formatting**: Prettier
- **CI/CD**: GitHub Actions

## Project Structure

```
playwright-ecommerce/
├── src/
│   ├── pages/              # Page Object Models
│   ├── tests/              # Test Specifications
│   ├── utils/              # Utilities & Helpers
│   └── fixtures/           # Test Data
├── reports/                # Test Reports
├── playwright.config.ts    # Playwright Configuration
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

```bash
# Clone the repository
git clone <repository-url>
cd playwright-ecommerce

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install

# Install specific browsers
npx playwright install chromium
npx playwright install firefox
npx playwright install webkit
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode
```bash
npm run test:headed
```

### Run tests in UI mode
```bash
npm run test:ui
```

### Run tests with debug
```bash
npm run test:debug
```

### Run specific project
```bash
npm run test:chromium
npm run test:firefox
npm run test:safari
```

### Run tests in parallel
```bash
npm run test:parallel
```

### Run tests serially
```bash
npm run test:serial
```

### Run tests matching pattern
```bash
npm run test:grep "login"
```

### List all tests
```bash
npm run test:list
```

## Test Reports

### View HTML report
```bash
npm run report
```

### Generate Allure report
```bash
npm run report:generate
```

## Code Quality

### Run linting
```bash
npm run lint
```

### Fix linting errors
```bash
npm run lint:fix
```

### Format code
```bash
npm run format
```

### Clean test results
```bash
npm run clean
```

## Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
BASE_URL=https://www.saucedemo.com
CI=false
```

### Base URL Configuration

The base URL can be configured in:
1. `playwright.config.ts` - Default configuration
2. Environment variable `BASE_URL`
3. Test file - Using `test.use({ baseURL: '...' })`

### Test Configuration

Edit `playwright.config.ts` to customize:
- Test directory
- Reporters
- Timeouts
- Browser configurations
- Viewport sizes
- Parallel execution settings

## Test Data

Test data is located in `src/fixtures/testData.json` and can be accessed via `src/utils/testData.ts`.

### Adding Test Data

1. Add data to `src/fixtures/testData.json`
2. Export from `src/utils/testData.ts`
3. Use in tests with `testData.products.validProduct`

## Writing Tests

### Test Structure

```typescript
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Feature Name', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateTo('/');
  });

  test('should do something', async ({ page }) => {
    // Test implementation
    await expect(page).toHaveTitle(/expected/i);
  });
});
```

### Best Practices

1. **Use Page Objects**: Keep tests clean by using Page Object Models
2. **Use Data**: Use test data from fixtures, avoid hardcoding
3. **Descriptive Names**: Use clear test names and descriptions
4. **Single Responsibility**: Each test should test one thing
5. **Cleanup**: Use `afterEach` or `afterAll` for cleanup
6. **Assertions**: Use specific assertions with clear error messages
7. **Waits**: Use Playwright's auto-waiting, avoid hardcoded sleeps
8. **Screenshots**: Capture screenshots on failure
9. **Retry**: Use retry for flaky tests
10. **Isolation**: Ensure tests are independent

## Page Objects

### Creating a Page Object

```typescript
import { Page, Locator } from '@playwright/test';

export class MyPage {
  private page: Page;
  private myButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.myButton = page.locator('button#my-button');
  }

  async clickButton() {
    await this.myButton.click();
  }
}
```

### Using Page Objects in Tests

```typescript
import { MyPage } from '../pages/MyPage';

test('my test', async ({ page }) => {
  const myPage = new MyPage(page);
  await myPage.clickButton();
});
```

## CI/CD Integration

### GitHub Actions

The project includes GitHub Actions workflow in `.github/workflows/test.yml`.

Features:
- Runs on push and PR
- Matrix testing (multiple browsers)
- Parallel execution
- Artifact uploads
- Report generation

## Troubleshooting

### Common Issues

1. **Browser not installed**
   ```bash
   npx playwright install
   ```

2. **Timeout errors**
   - Increase timeout in `playwright.config.ts`
   - Check network connectivity
   - Verify application is running

3. **Selectors not found**
   - Use `data-testid` attributes
   - Update selectors in Page Objects
   - Check for dynamic content

### Debug Mode

```bash
# Run with debug
npm run test:debug

# Run headed mode
npm run test:headed

# Use Playwright Inspector
npx playwright test --debug
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions, please create an issue on GitHub.

## Resources

- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Playwright API](https://playwright.dev/docs/api/class-page)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Allure Reports](https://allurereport.org/docs/)
