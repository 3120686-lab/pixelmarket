import { chromium, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const url = process.env.BASE_URL || 'http://localhost:3000';
const executablePath = process.env.CHROMIUM_EXECUTABLE;
const browser = await chromium.launch(executablePath ? {
  executablePath, args: ['--no-zygote', '--single-process'],
} : {});
const context = await browser.newContext({ viewport: { width: 1250, height: 900 }, reducedMotion: 'reduce' });
const page = await context.newPage();
const audits = [];
async function audit(state) {
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .analyze();
  audits.push({
    state, url: page.url(), engine: result.testEngine.version,
    violations: result.violations.map(({ id, impact, description, nodes }) => ({
      id, impact, description, nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
    })),
  });
}
try {
  await page.goto(url + '/products');
  await audit('Catalog');
  if (process.env.BASELINE !== '1') {
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('main')).toBeFocused();

    const trigger = page.getByRole('button', { name: 'Quick view: Landing Page Template' });
    // Reach the dialog trigger through the sequential keyboard order.
    for (let i = 0; i < 15 && !(await trigger.evaluate((node) => node === document.activeElement)); i++) {
      await page.keyboard.press('Tab');
    }
    await expect(trigger).toBeFocused();
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog', { name: 'Landing Page Template' });
    const close = dialog.getByRole('button', { name: 'Close preview' });
    const productLink = dialog.getByRole('link', { name: 'Open product page' });
    await expect(close).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(productLink).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(close).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(productLink).toBeFocused();
    await audit('Quick view dialog');
    await page.screenshot({path: process.env.DIALOG_SCREENSHOT || 'quick-view.png'});
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();

    const increase = page.getByRole('article').first().getByRole('button', { name: 'Increase quantity' });
    for (let i = 0; i < 12 && !(await increase.evaluate((node) => node === document.activeElement)); i++) {
      await page.keyboard.press('Tab');
    }
    await expect(increase).toBeFocused();
    await page.keyboard.press('Space');
    await expect(page.getByTestId('quantity').first()).toHaveValue('2');
    const add = page.getByRole('article').first().getByRole('button', { name: 'Add to Cart' });
    for (let i = 0; i < 12 && !(await add.evaluate((node) => node === document.activeElement)); i++) {
      await page.keyboard.press('Shift+Tab');
    }
    await expect(add).toBeFocused();
    await page.keyboard.press('Space');
    await expect(page.getByTestId('cart-total')).toHaveText('$36.00');
    const clear = page.getByRole('button', { name: 'Clear cart' });
    for (let i = 0; i < 40 && !(await clear.evaluate((node) => node === document.activeElement)); i++) {
      await page.keyboard.press('Tab');
    }
    await expect(clear).toBeFocused();
    await page.keyboard.press('Enter');
    const confirm = page.getByRole('alertdialog', { name: 'Clear shopping cart?' });
    await expect(confirm.getByRole('button', { name: 'Cancel' })).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(confirm.getByRole('button', { name: 'Confirm clear cart' })).toBeFocused();
    await audit('Clear cart alert dialog');
    await page.keyboard.press('Enter');
    await expect(confirm).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'Shopping Cart' })).toBeFocused();
    await expect(page.getByText('Your cart is empty.', { exact: false })).toBeVisible();
  }
  await page.goto(url + '/products/1');
  await audit('Product page');
  console.log(JSON.stringify(audits, null, 2));
  if (process.env.BASELINE !== '1' && audits.some((result) => result.violations.length)) process.exitCode = 1;
} finally {
  await browser.close();
}
