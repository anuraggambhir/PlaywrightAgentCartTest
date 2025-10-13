# 🚀 Quick Start Guide - GreenKart Test Automation

## ⚡ Get Started in 3 Steps

### Step 1: Open Playwright UI
```powershell
npm run test:ui
```

This opens an interactive test runner where you can:
- ✅ See all 22 tests
- ✅ Run tests with a single click
- ✅ Watch execution in real-time
- ✅ Debug failures instantly

---

### Step 2: Update Selectors (IMPORTANT!)

Before tests will pass, you need to update the selectors to match the actual application.

#### Use Playwright Codegen to find selectors:
```powershell
npx playwright codegen https://rahulshettyacademy.com/seleniumPractise/#/
```

This opens the application with a recorder. Click elements to see their selectors!

#### Files to update:
1. **`pages/HomePage.ts`**
   - Search input: `this.searchInput = page.locator('.search-keyword');`
   - Product cards: `this.productCards = page.locator('.product');`
   - Add to cart buttons: Look for button text or class
   - Cart icon: Find the cart icon selector
   - Cart counter: Find the counter badge

2. **`pages/CartPage.ts`**
   - Cart items: `this.cartItems = page.locator('.cart-item');`
   - Proceed button: `this.proceedButton = page.locator('button:has-text("PROCEED TO CHECKOUT")');`
   - Total amount: Find the total price element

3. **`pages/CheckoutPage.ts`**
   - Promo code input
   - Country dropdown
   - Terms checkbox
   - Proceed button

---

### Step 3: Run Your First Test

#### Run a single test:
```powershell
npx playwright test tests/1.1-view-product-catalog.spec.ts --headed
```

#### Run all tests in a category:
```powershell
# Run all search tests
npx playwright test tests/2.*.spec.ts --headed
```

#### Run all tests:
```powershell
npm test
```

---

## 🎯 Test Execution Examples

### Watch tests run (headed mode):
```powershell
npm run test:headed
```

### Debug a failing test:
```powershell
npx playwright test tests/3.1-add-single-item.spec.ts --debug
```

### Run tests in Chrome only:
```powershell
npm run test:chrome
```

### View test report after run:
```powershell
npm run report
```

---

## 🔍 Finding the Right Selectors

### Method 1: Playwright Codegen (Recommended)
```powershell
npx playwright codegen https://rahulshettyacademy.com/seleniumPractise/#/
```
- Click on elements
- Copy the selector shown
- Paste into your Page Object

### Method 2: Browser DevTools
1. Open the app in Chrome
2. Right-click element → Inspect
3. Copy selector (right-click in Elements panel)
4. Update Page Object

### Example Selector Updates:

**Before (placeholder):**
```typescript
readonly searchInput: Locator = page.locator('input[type="search"]');
```

**After (from Codegen):**
```typescript
readonly searchInput: Locator = page.locator('.search-keyword');
```

---

## 📁 Project Structure Quick Reference

```
AgentPlaywright/
├── pages/              # Page Objects (UPDATE SELECTORS HERE!)
│   ├── BasePage.ts
│   ├── HomePage.ts     ⬅️ UPDATE THIS
│   ├── CartPage.ts     ⬅️ UPDATE THIS
│   └── CheckoutPage.ts ⬅️ UPDATE THIS
├── tests/              # Test files (22 tests)
│   ├── 1.1-view-product-catalog.spec.ts
│   ├── 2.1-search-existing-product.spec.ts
│   └── ... (20 more tests)
└── playwright.config.ts
```

---

## ✅ Checklist

- [ ] Opened Playwright UI (`npm run test:ui`)
- [ ] Ran Playwright Codegen to find selectors
- [ ] Updated selectors in `pages/HomePage.ts`
- [ ] Updated selectors in `pages/CartPage.ts`
- [ ] Updated selectors in `pages/CheckoutPage.ts`
- [ ] Ran first test successfully
- [ ] Viewed test report

---

## 🎬 Your First Test Run

1. **Open Terminal** in VS Code (`` Ctrl+` ``)

2. **Run Playwright UI:**
   ```powershell
   npm run test:ui
   ```

3. **Select a test** from the list (try "View Product Catalog")

4. **Click the green play button** ▶️

5. **Watch it run!** 🎉

---

## 💡 Tips

- **Start Small**: Begin with test 1.1 (View Product Catalog)
- **Use Codegen**: It's the easiest way to find selectors
- **Check Slowly**: Update one Page Object at a time
- **Run Often**: Test after each selector update
- **Use Debug Mode**: Add `--debug` flag to step through tests

---

## 🆘 Common Issues

### "Element not found"
→ Selector is wrong. Use Codegen to find the correct one.

### "Timeout waiting for element"
→ Element might load slowly. Add `await page.waitForLoadState('networkidle')`

### "Test failed"
→ Run with `--debug` flag to see where it failed

---

## 📚 Commands Summary

| Command | What It Does |
|---------|--------------|
| `npm run test:ui` | Opens interactive test runner |
| `npx playwright codegen [url]` | Find selectors easily |
| `npm test` | Run all tests |
| `npm run test:headed` | See browser while testing |
| `npx playwright test [file] --debug` | Debug a test |
| `npm run report` | View test results |

---

## 🎉 You're Ready!

**Start with:**
```powershell
npm run test:ui
```

Then update selectors and watch your tests come to life! 🚀

---

**Need Help?**
- Check `README.md` for detailed docs
- Check `PROJECT_SUMMARY.md` for project overview
- Visit [Playwright Docs](https://playwright.dev)

**Happy Testing! 🎭**
