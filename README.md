# GreenKart Playwright Test Automation

Comprehensive test automation suite for GreenKart E-Commerce Application using Playwright and Page Object Model (POM).

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npm run install:browsers
```

## 📁 Project Structure

```
AgentPlaywright/
├── pages/                      # Page Object Model classes
│   ├── BasePage.ts            # Base page with common methods
│   ├── HomePage.ts            # Home page with product listing
│   ├── CartPage.ts            # Shopping cart page
│   └── CheckoutPage.ts        # Checkout page
├── tests/                      # Test specifications
│   ├── 1.x - Product Browsing
│   ├── 2.x - Search Functionality
│   ├── 3.x - Adding Items to Cart
│   ├── 4.x - Shopping Cart Management
│   └── 5.x - Checkout Process
├── playwright.config.ts       # Playwright configuration
├── package.json              # Project dependencies
└── README.md                 # This file
```

## 🧪 Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (see browser)
```bash
npm run test:headed
```

### Run tests in UI mode (interactive)
```bash
npm run test:ui
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests in specific browser
```bash
npm run test:chrome
npm run test:firefox
npm run test:webkit
```

### Run tests in all browsers
```bash
npm run test:all-browsers
```

### Run specific test file
```bash
npx playwright test tests/3.1-add-single-item.spec.ts
```

### Run tests matching a pattern
```bash
npx playwright test --grep "Search"
```

## 📊 View Test Reports

After running tests, view the HTML report:
```bash
npm run report
```

## 🎯 Test Scenarios Covered

### 1. Product Browsing and Display (2 tests)
- ✅ View Product Catalog
- ✅ Product Information Display

### 2. Search Functionality (4 tests)
- ✅ Search for Existing Product
- ✅ Search with Partial Text
- ✅ Search with No Results
- ✅ Clear Search

### 3. Adding Items to Cart (5 tests)
- ✅ Add Single Item to Cart
- ✅ Add Multiple Different Items
- ✅ Adjust Quantity Before Adding
- ✅ Use Decrement Quantity Control
- ✅ Add Multiple Quantities of Same Item

### 4. Shopping Cart Management (5 tests)
- ✅ View Cart Contents
- ✅ Verify Price Calculations
- ✅ Update Quantity in Cart
- ✅ Remove Item from Cart
- ✅ Empty Cart Completely

### 5. Checkout Process (6 tests)
- ✅ Proceed to Checkout with Items
- ✅ Apply Valid Promo Code
- ✅ Apply Invalid Promo Code
- ✅ Complete Checkout - Valid Data
- ✅ Complete Checkout - Missing Fields
- ✅ Country Dropdown Search

**Total: 22 Automated Test Scenarios**

## 🏗️ Page Object Model

The project follows the Page Object Model (POM) design pattern for maintainability and reusability:

### BasePage
- Common methods for all pages (navigation, wait functions)

### HomePage
- Product listing and display
- Search functionality
- Add to cart operations
- Quantity management

### CartPage
- View cart contents
- Update quantities
- Remove items
- Price calculations

### CheckoutPage
- Promo code application
- Country selection
- Terms and conditions
- Order completion

## 🔧 Configuration

### Playwright Config (`playwright.config.ts`)
- **Base URL**: `https://rahulshettyacademy.com/seleniumPractise/#/`
- **Browsers**: Chromium, Firefox, WebKit, Mobile Chrome, Mobile Safari
- **Parallel Execution**: Enabled
- **Retries**: 2 on CI, 0 locally
- **Screenshots**: On failure
- **Videos**: On failure
- **Traces**: On first retry

## 📝 Test Data

### Sample Products
- Brocolli - 120
- Cauliflower - 60
- Cucumber - 48
- Tomato - 78
- Carrot - 27
- And 15+ more...

### Promo Codes
- Valid: `rahulshettyacademy`
- Invalid: `INVALID123`

### Countries
- India
- United States
- United Kingdom
- Australia

## 🐛 Debugging

### Debug a specific test
```bash
npx playwright test tests/3.1-add-single-item.spec.ts --debug
```

### View trace
```bash
npx playwright show-trace trace.zip
```

## 📈 CI/CD Integration

The tests are configured to run in CI environments with:
- Automatic retries
- Sequential execution for stability
- Comprehensive reporting

## 🤝 Contributing

1. Add new test scenarios following the existing naming convention
2. Update Page Objects if new elements are introduced
3. Follow TypeScript and Playwright best practices
4. Ensure tests are independent and can run in parallel

## 📚 Resources

- [Playwright Documentation](https://playwright.dev)
- [Test Plan Document](./# GreenKart E-Commerce Application - Tes.md)
- [GreenKart Application](https://rahulshettyacademy.com/seleniumPractise/#/)

## 📄 License

ISC

---

**Created**: October 13, 2025  
**Application**: GreenKart E-Commerce  
**Framework**: Playwright + TypeScript  
**Pattern**: Page Object Model (POM)
