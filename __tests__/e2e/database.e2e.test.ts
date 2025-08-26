import { test, expect } from '@playwright/test';

test.describe('End-to-End Database Tests', () => {
  test('should load the homepage and display recent applications', async ({ page }) => {
    await page.goto('/');
    const recentApps = await page.$$('.recent-app');
    expect(recentApps.length).toBeGreaterThan(0);
  });

  test('should create a new application via UI', async ({ page }) => {
    await page.goto('/applications');
    await page.click('button#create-new-app');
    await page.fill('input[name="appName"]', 'E2E Test App');
    await page.click('button#save-app');
    const successMessage = await page.$('text=Application created successfully');
    expect(successMessage).toBeTruthy();
  });
});