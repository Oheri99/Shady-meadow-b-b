import { test, expect } from '@playwright/test';

test('Verify location Contact Information ', async ({ page }) => {
  // Navigate to the main page
  await page.goto('https://automationintesting.online/');

  // Click on the 'Location' link in the navigation
  await page.getByRole('link', { name: 'Location' }).click();

  // Assert that the 'Contact Information' heading is visible
  await expect(page.getByRole('heading', { name: 'Contact Information' })).toBeVisible();

  // Click on the 'Contact Information' heading
  await page.getByRole('heading', { name: 'Contact Information' }).click();

  // Assert that a specific text related to location is visible
  await expect(page.getByText('Find us in the beautiful')).toBeVisible();

  // Click on the 'Our Location' heading
  await page.getByRole('heading', { name: 'Our Location' }).click();

  // Assert that the location section contains the expected text
  await expect(page.locator('#location')).toContainText('Our Location');
  
// Close the browser page
  await page.close();
});
