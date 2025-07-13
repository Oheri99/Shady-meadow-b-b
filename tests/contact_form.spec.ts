import { test, expect } from '@playwright/test';

// Contact functionality
test('should fill a contact form successfully', async ({ page }) => {
  // Navigate to the contact page
  await page.goto('https://automationintesting.online/#contact');

  // Generate random input data for the form
  const randomName = `User${Math.floor(Math.random() * 10000)}`;
  const randomEmail = `user${Math.floor(Math.random() * 10000)}@example.com`;
  const randomPhone = `1${Math.floor(1000000000 + Math.random() * 9000000000)}`;
  const subjects = ['Reservation', 'Inquiry', 'Support', 'Feedback'];
  const randomSubject = subjects[Math.floor(Math.random() * subjects.length)];
  const randomMessage = `This is a test message #${Math.floor(Math.random() * 10000)}.`;

  // Define form field locators
  const name = page.locator('#name');
  const email = page.locator('#email');
  const phone = page.locator('#phone');
  const subject = page.locator('#subject');
  const message = page.locator('#description');
  const submitButton = page.locator('button[type="submit"]');

  // Fill in the form fields
  await name.fill(randomName);
  await email.fill(randomEmail);
  await phone.fill(randomPhone);
  await subject.fill(randomSubject);
  await message.fill(randomMessage);

  // Submit the form
  await page.getByRole('button', { name: 'Submit' }).click();

  // Verify success confirmation message is displayed
  await expect(page.locator('#contact')).toContainText("We'll get back to you about");
});

// Location and form validation test
test('validation error messages should displayed', async ({ page }) => {
  // Navigate to homepage
  await page.goto('https://automationintesting.online/');

  // Click the 'Location' link
  await page.getByRole('link', { name: 'Location' }).click();

  // Verify that the Location section contains expected text
  await expect(page.locator('#location')).toContainText('Our Location');

  // Attempt to submit the contact form without filling it
  await page.getByRole('button', { name: 'Submit' }).click();

  // Verify that validation error messages are displayed
  await expect(page.locator('#contact')).toContainText(
    'Subject must be between 5 and 100 characters.' +
    'Phone must be between 11 and 21 characters.' +
    'Phone may not be blank' +
    'Email may not be blank' +
    'Subject may not be blank' +
    'Name may not be blank' +
    'Message must be between 20 and 2000 characters.' +
    'Message may not be blank'
  );

  // Close the browser page
  await page.close();
});




