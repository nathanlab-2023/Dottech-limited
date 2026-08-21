import { expect, test } from '@playwright/test';

test('login entry point uses Dot Tech branding', async ({ page }) => {
  await page.goto('/login');
  await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
  await expect(page.getByText('Operations console')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();
});

test('dashboard is protected without a session', async ({ page }) => {
  await page.goto('/dashboard');
  await expect(page).toHaveURL(/\/login\?next=%2Fdashboard/);
  await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
});

test('workflow routes redirect to login without a session', async ({ page }) => {
  for (const route of ['/leads', '/content', '/projects', '/audit', '/analytics']) {
    await page.goto(route);
    await expect(page).toHaveURL(new RegExp(`\\/login\\?next=%2F${route.slice(1)}`));
  }
});

test('login form reports unavailable authentication service safely', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Password').fill('not-a-real-password');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.locator('p[role="alert"]')).toContainText(/unavailable|invalid credentials|not configured/i);
});
