// spec: # GreenKart E-Commerce Application - Tes.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Checkout Process', () => {
  test('Country Dropdown Search', async ({ page }) => {
    const homePage = new HomePage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // 1. Navigate to cart page and then to country selection page
    await homePage.goto();
    await homePage.addToCart('Brocolli');
    await homePage.openCart();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    await page.waitForTimeout(500);

    // 2. Click Place Order to go to country selection page
    await cartPage.placeOrder();

    // 3. Verify navigation to country selection page
    await expect(page).toHaveURL(/#\/country/);

    // 4. Verify country dropdown is visible
    await expect(checkoutPage.countryDropdown).toBeVisible();

    // 5. Select India from dropdown
    await checkoutPage.selectCountry('India');

    // 6. Verify selected country
    const selectedCountry = await checkoutPage.getSelectedCountry();
    expect(selectedCountry).toContain('India');

    // 7. Try selecting another country
    await checkoutPage.selectCountry('United States');
    const newSelection = await checkoutPage.getSelectedCountry();
    expect(newSelection).toContain('United States');
  });
});
