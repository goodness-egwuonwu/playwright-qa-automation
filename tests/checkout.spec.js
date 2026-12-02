import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('checkout flow', () => {
  let checkout;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    checkout = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addFirstItemToCart();
    await checkout.startCheckout();
  });

  test('successful checkout shows correct totals and confirmation', async () => {
    await checkout.fillDetails('Goodness', 'Egwuonwu', '100001');

    await expect(checkout.itemTotal).toHaveText('Item total: $29.99');
    await expect(checkout.tax).toHaveText('Tax: $2.40');
    await expect(checkout.total).toHaveText('Total: $32.39');

    await checkout.finishButton.click();
    await expect(checkout.confirmation).toBeVisible();
  });

  const invalidCases = [
    { name: 'first name is missing', first: '', last: 'Egwuonwu', zip: '100001', error: 'First Name is required' },
    { name: 'last name is missing', first: 'Goodness', last: '', zip: '100001', error: 'Last Name is required' },
    { name: 'postal code is missing', first: 'Goodness', last: 'Egwuonwu', zip: '', error: 'Postal Code is required' },
  ];

  for (const c of invalidCases) {
    test(`checkout is blocked when ${c.name}`, async () => {
      await checkout.fillDetails(c.first, c.last, c.zip);
      await expect(checkout.errorMessage).toContainText(c.error);
    });
  }
});