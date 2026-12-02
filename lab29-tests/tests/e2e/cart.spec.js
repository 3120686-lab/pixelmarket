import { test, expect } from '@playwright/test';

test('adds the selected catalog product and opens the cart', async ({ page }) => {
  const product = { name: 'Landing Page Template', price: 21, imageUrl: '/images/landing-page.svg' };
  await page.route('**/api/products', (route) =>
    route.fulfill({ json: { data: [product] } }),
  );
  const response = page.waitForResponse((response) =>
    new URL(response.url()).pathname === '/api/products' && response.status() === 200,
  );
  await page.goto('/products');
  expect(await (await response).json()).toEqual({ data: [product] });

  const card = page.getByRole('article').filter({ hasText: product.name });
  await expect(card.getByText('$21', { exact: true })).toBeVisible();
  await card.getByRole('button', { name: 'Increase quantity' }).click();
  await card.getByRole('button', { name: 'Add to Cart' }).click();
  await page.getByLabel('Shopping cart: 2 items').click();
  await expect(page).toHaveURL(/\/products#cart$/);
  const cart = page.getByRole('region', { name: 'Shopping Cart' });
  await expect(cart.getByTestId('cart-row')).toContainText(product.name);
  await expect(cart.getByTestId('cart-row')).toContainText('2 × $21.00');
  await expect(cart.getByTestId('cart-total')).toHaveText('$42.00');
  await test.info().attach('Filled cart', { body: await page.screenshot(), contentType: 'image/png' });
});
