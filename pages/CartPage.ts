import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly url = 'https://rahulshettyacademy.com/seleniumPractise/#/cart';
  
  // Locators for cart table view (#/cart page)
  readonly cartTable: Locator;
  readonly cartRows: Locator;
  readonly proceedButton: Locator;
  readonly placeOrderButton: Locator;
  readonly totalAmount: Locator;
  readonly promoCodeInput: Locator;
  readonly promoApplyButton: Locator;

  constructor(page: Page) {
    super(page);
    // Cart page table structure
    this.cartTable = page.locator('table');
    this.cartRows = page.locator('table tbody tr');
    this.proceedButton = page.getByRole('button', { name: 'PROCEED TO CHECKOUT' });
    this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
    this.totalAmount = page.locator('.totAmt');
    this.promoCodeInput = page.getByPlaceholder('Enter promo code');
    this.promoApplyButton = page.getByRole('button', { name: 'Apply' });
  }

  async goto() {
    await this.navigate(this.url);
  }

  async getCartItemRow(productName: string): Promise<Locator> {
    return this.page.locator('table tbody tr', { hasText: productName }).first();
  }

  async getItemQuantity(productName: string): Promise<number> {
    const row = await this.getCartItemRow(productName);
    const quantityText = await row.locator('td:nth-child(3) p').textContent();
    return parseInt(quantityText || '0');
  }

  async getItemPrice(productName: string): Promise<number> {
    const row = await this.getCartItemRow(productName);
    const priceText = await row.locator('td:nth-child(4) p').textContent();
    return parseInt(priceText || '0');
  }

  async getItemTotal(productName: string): Promise<number> {
    const row = await this.getCartItemRow(productName);
    const totalText = await row.locator('td:nth-child(5) p').textContent();
    return parseInt(totalText || '0');
  }

  async getTotalAmount(): Promise<number> {
    const totalText = await this.totalAmount.textContent();
    return parseInt(totalText || '0');
  }

  async getCartItemCount(): Promise<number> {
    return await this.cartRows.count();
  }

  async proceedToCheckout() {
    await this.proceedButton.click();
    await this.page.waitForTimeout(500);
  }

  async placeOrder() {
    await this.placeOrderButton.click();
    await this.page.waitForTimeout(500);
  }

  async verifyItemInCart(productName: string): Promise<boolean> {
    const row = await this.getCartItemRow(productName);
    return await row.isVisible();
  }
  
  async applyPromoCode(code: string) {
    await this.promoCodeInput.fill(code);
    await this.promoApplyButton.click();
    await this.page.waitForTimeout(500);
  }
}
