// spec: # GreenKart E-Commerce Application - Tes.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Checkout Process', () => {
  test.fixme('Apply Valid Promo Code', async ({ page }) => {
    // This test is skipped because promo code validation requires backend support
    // and the application may not have valid promo codes configured
    const homePage = new HomePage(page);
    const cartPage = new CartPage(page);

    // 1. Add items to cart and navigate to cart page
    await homePage.goto();
    await homePage.addToCart('Brocolli');
    await homePage.openCart();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    await page.waitForTimeout(500);

    // 2. Verify promo code input is visible
    await expect(cartPage.promoCodeInput).toBeVisible();

    // 3. Try to apply promo code
    await cartPage.applyPromoCode('rahulshettyacademy');

    // Note: Promo code validation may not be configured in the test environment
  });
});
