// spec: # GreenKart E-Commerce Application - Tes.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Checkout Process', () => {
  test('Complete Checkout - Missing Fields', async ({ page }) => {
    const homePage = new HomePage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // 1. Add items and navigate to cart page
    await homePage.goto();
    await homePage.addToCart('Brocolli');
    await homePage.openCart();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    await page.waitForTimeout(500);

    // 2. Click Place Order to go to country selection page
    await cartPage.placeOrder();

    // 3. Verify navigation to country selection page
    await expect(page).toHaveURL(/#\/country/);

    // 4. Leave country field on default (Select)
    // 5. Leave terms checkbox unchecked
    const isChecked = await checkoutPage.isTermsChecked();
    expect(isChecked).toBeFalsy();

    // 6. Attempt to click "Proceed" button
    const isButtonEnabled = await checkoutPage.isProceedButtonEnabled();
    
    if (isButtonEnabled) {
      // If button is enabled, clicking should show validation or stay on page
      await checkoutPage.clickProceed();
      
      // 7. Verify we're still on the country page (validation prevented proceeding)
      await page.waitForTimeout(1000);
      const currentUrl = page.url();
      expect(currentUrl).toContain('/country');
    } else {
      // Button is disabled, which is correct validation behavior
      expect(isButtonEnabled).toBeFalsy();
    }
  });
});
