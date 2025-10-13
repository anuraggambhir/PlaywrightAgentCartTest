// spec: # GreenKart E-Commerce Application - Tes.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Product Browsing and Display', () => {
  test('Product Information Display', async ({ page }) => {
    const homePage = new HomePage(page);

    // 1. Navigate to the homepage
    await homePage.goto();

    // 2. Select the first product card
    const firstProduct = homePage.productCards.first();

    // 3. Verify product name is visible
    await expect(firstProduct.locator('.product-name')).toBeVisible();
    const productName = await firstProduct.locator('.product-name').textContent();
    expect(productName).toBeTruthy();
    expect(productName?.trim()).not.toBe('');

    // 4. Verify price is displayed with proper format
    await expect(firstProduct.locator('.product-price')).toBeVisible();
    const price = await firstProduct.locator('.product-price').textContent();
    expect(price).toMatch(/\d+/);

    // 5. Verify product image loads
    const productImage = firstProduct.locator('.product-image');
    await expect(productImage).toBeVisible();
    const imageSrc = await productImage.locator('img').getAttribute('src');
    expect(imageSrc).toBeTruthy();

    // 6. Verify ADD TO CART button is present
    const addButton = firstProduct.locator('button');
    await expect(addButton).toBeVisible();
    await expect(addButton).toBeEnabled();
  });
});
