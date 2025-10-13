// spec: # GreenKart E-Commerce Application - Tes.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Adding Items to Cart', () => {
  test('Use Decrement Quantity Control', async ({ page }) => {
    const homePage = new HomePage(page);

    // 1. Navigate to homepage
    await homePage.goto();

    // 2. Find any product
    const productCards = homePage.productCards;
    const firstProduct = productCards.first();
    await expect(firstProduct).toBeVisible();

    // Get product name
    const productName = await firstProduct.locator('.product-name').textContent();
    expect(productName).toBeTruthy();

    // 3. Verify default quantity is 1
    const initialQuantity = await homePage.getQuantity(productName!.trim());
    expect(initialQuantity).toBe(1);

    // 4. Try to click decrement button
    // The button should either be disabled or prevent going below 1
    const decrementBtn = firstProduct.locator('.decrement');
    
    if (await decrementBtn.isEnabled()) {
      await homePage.decrementQuantity(productName!.trim());
      
      // 5. Verify quantity doesn't go below 1
      const finalQuantity = await homePage.getQuantity(productName!.trim());
      expect(finalQuantity).toBeGreaterThanOrEqual(1);
    } else {
      // Button is disabled at minimum value
      expect(await decrementBtn.isDisabled()).toBeTruthy();
    }
  });
});
