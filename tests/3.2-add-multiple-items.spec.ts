// spec: # GreenKart E-Commerce Application - Tes.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';

test.describe('Adding Items to Cart', () => {
  test('Add Multiple Different Items', async ({ page }) => {
    const homePage = new HomePage(page);
    const cartPage = new CartPage(page);

    // 1. Navigate to homepage with empty cart
    await homePage.goto();

    // 2. Add "Brocolli" to cart
    await homePage.addToCart('Brocolli');

    // 3. Add "Cauliflower" to cart
    await homePage.addToCart('Cauliflower');

    // 4. Add "Cucumber" to cart
    await homePage.addToCart('Cucumber');

    // 5. Verify cart counter shows 3
    const cartCount = await homePage.getCartCount();
    expect(cartCount).toBe(3);

    // 6. Navigate to cart page
    await homePage.openCart();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    await page.waitForTimeout(500);

    // 7. Verify all 3 items present
    const broccolliInCart = await cartPage.verifyItemInCart('Brocolli');
    const cauliflowerInCart = await cartPage.verifyItemInCart('Cauliflower');
    const cucumberInCart = await cartPage.verifyItemInCart('Cucumber');

    expect(broccolliInCart).toBeTruthy();
    expect(cauliflowerInCart).toBeTruthy();
    expect(cucumberInCart).toBeTruthy();
  });
});
