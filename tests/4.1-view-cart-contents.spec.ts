// spec: # GreenKart E-Commerce Application - Tes.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';

test.describe('Shopping Cart Management', () => {
  test('View Cart Contents', async ({ page }) => {
    const homePage = new HomePage(page);
    const cartPage = new CartPage(page);

    // 1. Add "Brocolli" (120) to cart
    await homePage.goto();
    await homePage.addToCart('Brocolli');

    // 2. Add "Cauliflower" (60) to cart
    await homePage.addToCart('Cauliflower');

    // 3. Navigate to cart page
    await homePage.openCart();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    await page.waitForTimeout(500);

    // 4. Verify both items are listed
    const broccolliInCart = await cartPage.verifyItemInCart('Brocolli');
    const cauliflowerInCart = await cartPage.verifyItemInCart('Cauliflower');
    expect(broccolliInCart).toBeTruthy();
    expect(cauliflowerInCart).toBeTruthy();

    // 5. Verify each shows name, quantity, price
    const broccolliQuantity = await cartPage.getItemQuantity('Brocolli');
    const cauliflowerQuantity = await cartPage.getItemQuantity('Cauliflower');
    expect(broccolliQuantity).toBeGreaterThan(0);
    expect(cauliflowerQuantity).toBeGreaterThan(0);

    // 6. Verify total price displayed
    const total = await cartPage.getTotalAmount();
    expect(total).toBe(180); // 120 + 60
  });
});
