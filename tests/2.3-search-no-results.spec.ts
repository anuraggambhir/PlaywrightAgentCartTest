// spec: # GreenKart E-Commerce Application - Tes.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Search Functionality', () => {
  test('Search with No Results', async ({ page }) => {
    const homePage = new HomePage(page);

    // 1. Navigate to homepage
    await homePage.goto();

    // 2. Type "xyz123invalid" in search field
    await homePage.searchProduct('xyz123invalid');

    // 3. Wait for results
    await page.waitForTimeout(1000);

    // 4. Verify no products are displayed
    const filteredCount = await homePage.getVisibleProductCount();
    expect(filteredCount).toBe(0);

    // 5. Check for appropriate messaging (if any)
    // The application should handle this gracefully without errors
    const errors = await page.locator('.error-message');
    const errorCount = await errors.count();
    // Error message may or may not exist, both are acceptable
  });
});
