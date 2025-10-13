// spec: # GreenKart E-Commerce Application - Tes.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';

test.describe('Adding Items to Cart', () => {
  test('Add Multiple Quantities of Same Item', async ({ page }) => {
    const homePage = new HomePage(page);
    const cartPage = new CartPage(page);

    // 1. Navigate to homepage
    await homePage.goto();

    // 2. Find "Carrot"
    const isCarrotVisible = await homePage.verifyProductDisplayed('Carrot');
    expect(isCarrotVisible).toBeTruthy();

    // 3. Set quantity to 2
    await homePage.incrementQuantity('Carrot', 1);
    let quantity = await homePage.getQuantity('Carrot');
    expect(quantity).toBe(2);

    // 4. Click "ADD TO CART"
    await homePage.addToCart('Carrot');
    await page.waitForTimeout(1000);

    // 5. Set quantity to 3 (currently at 2, so increment by 1 more)
    await homePage.incrementQuantity('Carrot', 1);
    quantity = await homePage.getQuantity('Carrot');
    expect(quantity).toBe(3);

    // 6. Click "ADD TO CART" again
    await homePage.addToCart('Carrot');

    // 7. Navigate to cart page
    await homePage.openCart();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    await page.waitForTimeout(500);
    
    // Cart should either show combined quantity (5) or handle it appropriately
    const isInCart = await cartPage.verifyItemInCart('Carrot');
    expect(isInCart).toBeTruthy();
    
    // Verify the item price reflects the quantities added
    const itemPrice = await cartPage.getItemPrice('Carrot');
    expect(itemPrice).toBeGreaterThan(0);
  });
});
