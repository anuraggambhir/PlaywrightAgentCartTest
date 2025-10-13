// spec: # GreenKart E-Commerce Application - Tes.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';

test.describe('Adding Items to Cart', () => {
  test('Add Single Item to Cart', async ({ page }) => {
    const homePage = new HomePage(page);
    const cartPage = new CartPage(page);

    // 1. Navigate to homepage
    await homePage.goto();

    // 2. Find product "Brocolli"
    const isBroccolliVisible = await homePage.verifyProductDisplayed('Brocolli');
    expect(isBroccolliVisible).toBeTruthy();

    // 3. Click "ADD TO CART" button for Brocolli
    await homePage.addToCart('Brocolli');

    // 4. Verify button text changes to "ADDED"
    const buttonText = await homePage.getAddToCartButtonText('Brocolli');
    expect(buttonText).toContain('ADDED');

    // 5. Verify cart counter increments by 1
    const cartCount = await homePage.getCartCount();
    expect(cartCount).toBe(1);

    // 6. Navigate to cart page
    await homePage.openCart();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    await page.waitForTimeout(500);

    // 7. Verify Brocolli is in cart
    const isInCart = await cartPage.verifyItemInCart('Brocolli');
    expect(isInCart).toBeTruthy();
  });
});
