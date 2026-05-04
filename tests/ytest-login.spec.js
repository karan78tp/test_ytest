import { test, expect } from '@playwright/test';

test('Valid Login with Landing Page Verification', async ({ page }) => {
  // Navigate to the target URL
  await page.goto('https://ytest.ai');

  // Step 1: Verify that the text 'Effortless Testing' is visible on the page
  await expect(page.getByText('Effortless Testing')).toBeVisible();

  // Step 2: Click on the 'Login' button
  await page.getByRole('button', { name: 'Login' }).click();

  // Step 3: Enter email in the email field
  // Note: Using environment variables for sensitive data
  await page.locator('input[type="email"]').fill(process.env.VALID_EMAIL || 'karan78tp@gmail.com');

  // Step 4: Enter password in the password field
  await page.locator('input[type="password"]').fill(process.env.VALID_PASSWORD || 'iAMGROOT@123');

  // Step 5: Click the 'Sign In' button
  await page.getByRole('button', { name: 'Sign In' }).click();
});