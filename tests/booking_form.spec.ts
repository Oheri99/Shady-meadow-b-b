import { test, expect } from '@playwright/test';

// Generates a random name from a predefined list
function getRandomName() {
  const names = ['Alice', 'Bob', 'Charlie', 'Diana', 'Evan', 'Fiona', 'George', 'Hannah'];
  return names[Math.floor(Math.random() * names.length)];
}

// Generates a random email based on the given name and a random domain
function getRandomEmail(name: string) {
  const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'testmail.com'];
  const domain = domains[Math.floor(Math.random() * domains.length)];
  return `${name.toLowerCase()}${Math.floor(Math.random() * 1000)}@${domain}`;
}

// Generates a random UK-style phone number starting with 07
function getRandomPhone() {
  return `07${Math.floor(100000000 + Math.random() * 900000000)}`;
}

// Main Playwright test to perform a booking with random user data
test('test booking with random user data', async ({ page }) => {
  // Generate random user details
  const firstName = getRandomName();
  const lastName = getRandomName();
  const email = getRandomEmail(firstName);
  const phone = getRandomPhone();

  // Navigate to the website
  await page.goto('https://automationintesting.online/');

  // Navigate to the booking section through the navbar
  await page.locator('#navbarNav').getByRole('link', { name: 'Booking' }).click();

  // Click on the first available "Book now" link
  await page.locator('div').filter({ hasText: /^£100 per nightBook now$/ }).getByRole('link').click();

  // Click the initial "Reserve Now" button to start the reservation
  await page.getByRole('button', { name: 'Reserve Now' }).click();

  // Fill in the booking form with random user details
  await page.getByRole('textbox', { name: 'Firstname' }).fill(firstName);
  await page.getByRole('textbox', { name: 'Lastname' }).fill(lastName);
  await page.getByRole('textbox', { name: 'Email' }).fill(email);
  await page.getByRole('textbox', { name: 'Phone' }).fill(phone);

  // Assert that the form still contains the 'Reserve Now' button before submission
  await expect(page.locator('form')).toContainText('Reserve Now');

  // Submit the reservation form
  await page.getByRole('button', { name: 'Reserve Now' }).click();

  // Close the browser page
  await page.close();
});

