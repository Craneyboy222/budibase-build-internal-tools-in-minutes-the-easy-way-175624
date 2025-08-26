import { test, expect } from '@playwright/test';
test.describe('Authentication End-to-End Tests', () => {
  test('User can log in with valid credentials', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="username"]', 'testuser');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('User cannot log in with invalid credentials', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="username"]', 'testuser');
    await page.fill('input[name="password"]', 'wrongpassword');
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message')).toHaveText('Invalid credentials');
  });

  test('User can log out', async ({ page }) => {
    await page.goto('/dashboard');
    await page.click('button[aria-label="Logout"]');
    await expect(page).toHaveURL('/login');
  });
});