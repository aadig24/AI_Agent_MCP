import { test, expect } from '@playwright/test';

test('can log in, add iphone X to cart, and verify it in checkout', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginPagePractise/');

  await page.getByLabel('Username:').fill('rahulshettyacademy');
  await page.getByLabel('Password:').fill('Learning@830$3mK2');
  await page.getByLabel('I Agree to the terms and conditions').check();
  await page.getByRole('button', { name: 'Sign In' }).click();

  await expect(page).toHaveURL(/\/angularpractice\/shop/);

  const iphoneCard = page.locator('app-card').filter({ hasText: 'iphone X' });
  await iphoneCard.getByRole('button', { name: /Add/i }).click();

  await page.locator('a.nav-link.btn.btn-primary').click();
  await expect(page.locator('h4.media-heading')).toHaveText('iphone X');

  await page.getByRole('button', { name: 'Checkout' }).click();
  await expect(page.getByRole('button', { name: 'Purchase' })).toBeVisible();
});