import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly url = 'https://rahulshettyacademy.com/seleniumPractise/#/';
  
  // Locators
  readonly searchInput: Locator;
  readonly productCards: Locator;
  readonly cartIcon: Locator;
  readonly cartCounter: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.locator('input[type="search"]');
    this.productCards = page.locator('.products .product');
    this.cartIcon = page.getByRole('link', { name: /Cart/ });
    this.cartCounter = page.locator('.cart-info table tbody tr td:nth-child(3)');
  }

  async goto() {
    await this.navigate(this.url);
  }

  async searchProduct(productName: string) {
    await this.searchInput.fill(productName);
    await this.page.waitForTimeout(500); // Wait for search filtering
  }

  async clearSearch() {
    await this.searchInput.clear();
    await this.page.waitForTimeout(500);
  }

  async getProductCard(productName: string): Promise<Locator> {
    return this.page.locator('.product', { hasText: productName });
  }

  async getProductPrice(productName: string): Promise<string> {
    const productCard = await this.getProductCard(productName);
    const priceText = await productCard.locator('p.product-price').textContent() || '';
    return priceText.replace('₹', '').trim();
  }

  async incrementQuantity(productName: string, times: number = 1) {
    const productCard = await this.getProductCard(productName);
    const incrementBtn = productCard.getByRole('link').filter({ hasText: '+' });
    for (let i = 0; i < times; i++) {
      await incrementBtn.click();
    }
  }

  async decrementQuantity(productName: string) {
    const productCard = await this.getProductCard(productName);
    const decrementBtn = productCard.getByRole('link').filter({ hasText: '–' });
    await decrementBtn.click();
  }

  async getQuantity(productName: string): Promise<number> {
    const productCard = await this.getProductCard(productName);
    const quantityInput = productCard.getByRole('spinbutton');
    const value = await quantityInput.inputValue();
    return parseInt(value);
  }

  async addToCart(productName: string) {
    const productCard = await this.getProductCard(productName);
    const addButton = productCard.locator('button', { hasText: 'ADD TO CART' });
    await addButton.click();
    await this.page.waitForTimeout(500); // Wait for cart update
  }

  async getAddToCartButtonText(productName: string): Promise<string> {
    const productCard = await this.getProductCard(productName);
    const addButton = productCard.locator('button');
    return await addButton.textContent() || '';
  }

  async getVisibleProductCount(): Promise<number> {
    return await this.productCards.count();
  }

  async getCartCount(): Promise<number> {
    const cartLinkText = await this.cartIcon.textContent();
    // Cart link shows "Cart X" where X is the count, or just "Cart" if empty
    if (!cartLinkText) return 0;
    const trimmed = cartLinkText.trim();
    const match = trimmed.match(/\d+/);
    return match ? parseInt(match[0]) : 0;
  }

  async openCart() {
    await this.cartIcon.click();
    await this.page.waitForTimeout(500);
  }

  async verifyProductDisplayed(productName: string): Promise<boolean> {
    const productCard = await this.getProductCard(productName);
    return await productCard.isVisible();
  }
}
