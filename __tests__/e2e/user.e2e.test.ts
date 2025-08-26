import { test, expect } from '@playwright/test';
test.describe('User Management End-to-End Tests', () => {
  test('Admin can view user list', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="username"]', 'admin');
    await page.fill('input[name="password"]', 'admin123');
    await page.click('button[type="submit"]');
    await page.goto('/users');
    await expect(page.locator('table')).toBeVisible();
  });

  test('Admin can assign roles to user', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="username"]', 'admin');
    await page.fill('input[name="password"]', 'admin123');
    await page.click('button[type="submit"]');
    await page.goto('/users');
    await page.click('text=Edit', { index: 0 });
    await page.selectOption('select[name="role"]', 'editor');
    await page.click('button[type="submit"]');
    await expect(page.locator('.role')).toHaveText('editor');
  });
});