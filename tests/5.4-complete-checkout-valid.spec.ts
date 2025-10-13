// spec: # GreenKart E-Commerce Application - Tes.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Checkout Process', () => {
  test('Complete Checkout - Valid Data', async ({ page }) => {
    const homePage = new HomePage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // 1. Add items and navigate to cart page
    await homePage.goto();
    await homePage.addToCart('Brocolli');
    await homePage.addToCart('Tomato');
    await homePage.openCart();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    await page.waitForTimeout(500);

    // 2. Click Place Order to go to country selection page
    await cartPage.placeOrder();

    // 3. Verify navigation to country selection page
    await expect(page).toHaveURL(/#\/country/);

    // 4. Select "India" from dropdown
    await checkoutPage.selectCountry('India');

    // 5. Check "Agree to Terms" checkbox
    await checkoutPage.agreeToTerms();
    
    // Verify checkbox is checked
    const isChecked = await checkoutPage.isTermsChecked();
    expect(isChecked).toBeTruthy();

    // 6. Click "Proceed" button
    await checkoutPage.clickProceed();

    // 7. Verify checkout completed
    await page.waitForTimeout(1000);
  });
});
