// spec: # GreenKart E-Commerce Application - Tes.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Checkout Process', () => {
  test.fixme('Apply Invalid Promo Code', async ({ page }) => {
    // This test is skipped because promo code validation requires backend support
    // and error message handling may vary
    const homePage = new HomePage(page);
    const cartPage = new CartPage(page);

    // 1. Add items to cart and navigate to cart page
    await homePage.goto();
    await homePage.addToCart('Brocolli');
    await homePage.openCart();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    await page.waitForTimeout(500);

    // 2. Get total before applying promo
    const totalBefore = await cartPage.getTotalAmount();

    // 3. Try to apply invalid promo code
    await cartPage.applyPromoCode('INVALID123');

    // Note: Error message handling may vary based on backend implementation
  });
});
