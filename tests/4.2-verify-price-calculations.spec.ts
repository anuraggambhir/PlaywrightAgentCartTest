// spec: # GreenKart E-Commerce Application - Tes.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';

test.describe('Shopping Cart Management', () => {
  test('Verify Price Calculations', async ({ page }) => {
    const homePage = new HomePage(page);
    const cartPage = new CartPage(page);

    // 1. Add "Brocolli" (120) quantity 1
    await homePage.goto();
    await homePage.addToCart('Brocolli');

    // 2. Add "Cauliflower" (60) quantity 2
    await homePage.incrementQuantity('Cauliflower', 1);
    const quantity = await homePage.getQuantity('Cauliflower');
    expect(quantity).toBe(2);
    await homePage.addToCart('Cauliflower');

    // 3. Navigate to cart page
    await homePage.openCart();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    await page.waitForTimeout(500);

    // 4. Verify prices and totals
    const broccolliPrice = await cartPage.getItemPrice('Brocolli');
    expect(broccolliPrice).toBe(120);

    const cauliflowerPrice = await cartPage.getItemPrice('Cauliflower');
    expect(cauliflowerPrice).toBe(60);

    const total = await cartPage.getTotalAmount();
    expect(total).toBe(240); // 120 + (60 × 2)
  });
});
