export class InventoryPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByText('Products', { exact: true });
    this.addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async addFirstItemToCart() {
    await this.addToCartButtons.first().click();
  }
}