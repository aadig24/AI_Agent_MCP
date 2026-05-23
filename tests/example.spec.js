import { test, expect } from '@playwright/test';

test('homepage is available', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('AiAgentMCP Playwright');
  await expect(page.getByRole('heading', { name: 'AiAgentMCP Playwright' })).toBeVisible();
});