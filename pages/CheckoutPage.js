export class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.cartLink = page.locator('.shopping_cart_link');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.postalCodeInput = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.errorMessage = page.getByText(/Error:/);
    this.itemTotal = page.getByText(/Item total:/);
    this.tax = page.getByText(/Tax:/);
    this.total = page.getByText(/^Total:/);
    this.confirmation = page.getByText('Thank you for your order!');
  }

  async startCheckout() {
    await this.cartLink.click();
    await this.checkoutButton.click();
  }

  async fillDetails(firstName, lastName, postalCode) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.continueButton.click();
  }
}