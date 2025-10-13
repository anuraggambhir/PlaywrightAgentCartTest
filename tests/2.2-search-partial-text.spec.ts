// spec: # GreenKart E-Commerce Application - Tes.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Search Functionality', () => {
  test('Search with Partial Text', async ({ page }) => {
    const homePage = new HomePage(page);

    // 1. Navigate to homepage
    await homePage.goto();

    // 2. Type "bro" in search field
    await homePage.searchProduct('bro');

    // 3. Wait for results to update
    await page.waitForTimeout(1000);

    // 4. Verify "Brocolli" appears in results
    const isBroccolliVisible = await homePage.verifyProductDisplayed('Brocolli');
    expect(isBroccolliVisible).toBeTruthy();

    // Verify partial text matching works
    const filteredCount = await homePage.getVisibleProductCount();
    expect(filteredCount).toBeGreaterThan(0);
  });
});
