// spec: # GreenKart E-Commerce Application - Tes.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Checkout Process', () => {
  test('Proceed to Checkout with Items', async ({ page }) => {
    const homePage = new HomePage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // 1. Add "Brocolli" and "Tomato" to cart
    await homePage.goto();
    await homePage.addToCart('Brocolli');
    await homePage.addToCart('Tomato');

    // 2. Navigate to cart page
    await homePage.openCart();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    await page.waitForTimeout(500);

    // 3. Verify navigation to cart page
    await expect(page).toHaveURL(/#\/cart/);

    // 4. Verify cart page displayed
    await expect(cartPage.promoCodeInput).toBeVisible();
    await expect(cartPage.placeOrderButton).toBeVisible();

    // 5. Verify items are in cart
    const broccolliInCart = await cartPage.verifyItemInCart('Brocolli');
    expect(broccolliInCart).toBeTruthy();
  });
});
