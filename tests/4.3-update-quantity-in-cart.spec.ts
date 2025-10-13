// spec: # GreenKart E-Commerce Application - Tes.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';

test.describe('Shopping Cart Management', () => {
  test.fixme('Update Quantity in Cart', async ({ page }) => {
    // This test is skipped because the GreenKart application does not support
    // updating item quantities in the cart page. Quantities must be adjusted
    // before adding items to cart.
    const homePage = new HomePage(page);
    const cartPage = new CartPage(page);

    // 1. Add "Tomato" to cart
    await homePage.goto();
    await homePage.addToCart('Tomato');

    // 2. Navigate to cart page
    await homePage.openCart();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    await page.waitForTimeout(500);

    // Get initial price
    const initialPrice = await cartPage.getItemPrice('Tomato');
    expect(initialPrice).toBe(16); // Tomato unit price

    // Note: Cart page does not have quantity update controls
    // This functionality is not available in the application
  });
});
