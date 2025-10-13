// spec: # GreenKart E-Commerce Application - Tes.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Product Browsing and Display', () => {
  test('View Product Catalog', async ({ page }) => {
    const homePage = new HomePage(page);

    // 1. Navigate to https://rahulshettyacademy.com/seleniumPractise/#/
    await homePage.goto();

    // 2. Wait for page to load completely
    await page.waitForLoadState('networkidle');

    // 3. Verify products are displayed
    const productCount = await homePage.getVisibleProductCount();
    expect(productCount).toBeGreaterThan(0);

    // 4. Count the number of products visible
    expect(productCount).toBeGreaterThanOrEqual(20);

    // 5. Verify each product has name, image, price, and add to cart button
    const firstProduct = homePage.productCards.first();
    await expect(firstProduct.locator('.product-name')).toBeVisible();
    await expect(firstProduct.locator('.product-image')).toBeVisible();
    await expect(firstProduct.locator('.product-price')).toBeVisible();
    await expect(firstProduct.locator('button')).toBeVisible();
  });
});
