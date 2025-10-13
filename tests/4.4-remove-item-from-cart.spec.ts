// spec: # GreenKart E-Commerce Application - Tes.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';

test.describe('Shopping Cart Management', () => {
  test.fixme('Remove Item from Cart', async ({ page }) => {
    // This test is skipped because the GreenKart application does not support
    // removing items from the cart page. The cart page is view-only.
    const homePage = new HomePage(page);
    const cartPage = new CartPage(page);

    // 1. Add multiple items to cart (Brocolli, Tomato, Carrot)
    await homePage.goto();
    await homePage.addToCart('Brocolli');
    await homePage.addToCart('Tomato');
    await homePage.addToCart('Carrot');

    // 2. Navigate to cart page
    await homePage.openCart();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    await page.waitForTimeout(500);

    // Note: Cart page does not have remove item functionality
    // This functionality is not available in the application
  });
});
