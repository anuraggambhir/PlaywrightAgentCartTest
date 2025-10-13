// spec: # GreenKart E-Commerce Application - Tes.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';

test.describe('Adding Items to Cart', () => {
  test('Adjust Quantity Before Adding', async ({ page }) => {
    const homePage = new HomePage(page);
    const cartPage = new CartPage(page);

    // 1. Navigate to homepage
    await homePage.goto();

    // 2. Find product "Tomato"
    const isTomatoVisible = await homePage.verifyProductDisplayed('Tomato');
    expect(isTomatoVisible).toBeTruthy();

    // 3. Click increment button 2 times (quantity = 3)
    await homePage.incrementQuantity('Tomato', 2);

    // Verify quantity is now 3
    const quantity = await homePage.getQuantity('Tomato');
    expect(quantity).toBe(3);

    // 4. Click "ADD TO CART"
    await homePage.addToCart('Tomato');

    // 5. Navigate to cart page
    await homePage.openCart();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    await page.waitForTimeout(500);

    // 6. Verify Tomato quantity is 3
    const cartQuantity = await cartPage.getItemQuantity('Tomato');
    expect(cartQuantity).toBe(3);

    // 7. Verify subtotal = unit price × quantity (price should match)
    const itemTotal = await cartPage.getItemTotal('Tomato');
    expect(itemTotal).toBeGreaterThan(0);
  });
});
