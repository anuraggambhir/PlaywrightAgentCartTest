import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  readonly url = 'https://rahulshettyacademy.com/seleniumPractise/#/country';
  
  // Locators
  readonly countryDropdown: Locator;
  readonly termsCheckbox: Locator;
  readonly termsLink: Locator;
  readonly proceedButton: Locator;

  constructor(page: Page) {
    super(page);
    this.countryDropdown = page.locator('select');
    this.termsCheckbox = page.locator('input[type="checkbox"]');
    this.termsLink = page.getByRole('link', { name: 'Terms & Conditions' });
    this.proceedButton = page.getByRole('button', { name: 'Proceed' });
  }

  async goto() {
    await this.navigate(this.url);
  }

  async selectCountry(country: string) {
    await this.countryDropdown.selectOption({ label: country });
  }

  async agreeToTerms() {
    await this.termsCheckbox.check();
  }

  async clickProceed() {
    await this.proceedButton.click();
    await this.page.waitForTimeout(500);
  }

  async isTermsChecked(): Promise<boolean> {
    return await this.termsCheckbox.isChecked();
  }

  async isProceedButtonEnabled(): Promise<boolean> {
    return await this.proceedButton.isEnabled();
  }
  
  async getSelectedCountry(): Promise<string> {
    return await this.countryDropdown.inputValue();
  }
}
