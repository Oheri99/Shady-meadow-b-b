import { test, expect, Page } from '@playwright/test';

/**
 * This test checks whether the homepage loads within an acceptable time frame (under 5 seconds).
 */
test('Load homepage within acceptable time', async ({ page }: { page: Page }) => {
  // Record the start time
  const start: number = Date.now();

  // Navigate to the website
  await page.goto('https://automationintesting.online/');

  // Calculate how long the navigation took
  const duration: number = Date.now() - start;

  // Assert that the duration is less than 5000 milliseconds (5 seconds)
  expect(duration).toBeLessThan(5000);

  // Close the browser page
  await page.close();
});

