// spec: # GreenKart E-Commerce Application - Tes.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Search Functionality', () => {
  test('Clear Search', async ({ page }) => {
    const homePage = new HomePage(page);

    // 1. Navigate to homepage
    await homePage.goto();
    
    const initialCount = await homePage.getVisibleProductCount();

    // 2. Type "tomato" in search
    await homePage.searchProduct('tomato');
    await page.waitForTimeout(500);

    // 3. Verify filtered results
    const filteredCount = await homePage.getVisibleProductCount();
    expect(filteredCount).toBeLessThan(initialCount);

    // 4. Clear the search field
    await homePage.clearSearch();

    // 5. Verify all products are displayed again
    const finalCount = await homePage.getVisibleProductCount();
    expect(finalCount).toBe(initialCount);
  });
});
