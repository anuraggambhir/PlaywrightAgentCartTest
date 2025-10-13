// spec: # GreenKart E-Commerce Application - Tes.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Search Functionality', () => {
  test('Search for Existing Product', async ({ page }) => {
    const homePage = new HomePage(page);

    // 1. Navigate to https://rahulshettyacademy.com/seleniumPractise/#/
    await homePage.goto();

    // 2. Locate the search input field
    await expect(homePage.searchInput).toBeVisible();

    // 3. Type "tomato" in the search field
    await homePage.searchProduct('tomato');

    // 4. Wait for search results to filter
    await page.waitForTimeout(1000);

    // 5. Count visible products
    const filteredCount = await homePage.getVisibleProductCount();

    // 6. Verify only matching products are shown
    expect(filteredCount).toBeGreaterThan(0);
    expect(filteredCount).toBeLessThan(20); // Should be less than total products

    // Verify the product contains "tomato"
    const isVisible = await homePage.verifyProductDisplayed('Tomato');
    expect(isVisible).toBeTruthy();
  });
});
