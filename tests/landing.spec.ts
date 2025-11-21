import { test, expect } from '@playwright/test';

test('landing page has correct title and content', async ({ page }) => {
    await page.goto('/');

    // Check title
    await expect(page).toHaveTitle(/Express Static Site/);

    // Check h1
    await expect(page.locator('h1')).toHaveText('Welcome to your Express Static Site!');

    // Check paragraph
    await expect(page.locator('p')).toHaveText('This page is being served by ExpressJS.');
});
