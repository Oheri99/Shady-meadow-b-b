import { test, expect } from '@playwright/test';

// Grouping tests related to Admin Login
test.describe('Admin Login', () => {

  // Runs before each test in this group
  test.beforeEach(async ({ page }) => {
    await page.goto('https://automationintesting.online/admin'); // Navigate to the admin login page
  });

  // Test for successful login with valid credentials
  test('should log in with valid admin credentials', async ({ page }) => {
    const usernameInput = page.locator('#username'); // Locate username input field
    const passwordInput = page.locator('#password'); // Locate password input field
    const loginButton = page.locator('button[type="submit"]'); // Locate login button

    await usernameInput.fill('admin'); // Enter valid username
    await passwordInput.fill('password'); // Enter valid password
    await loginButton.click(); // Click login button

    // Verify that Logout is visible, indicating a successful login
    await expect(page.locator('#navbarSupportedContent')).toContainText('Logout');
  });

  // Test for error message with invalid login credentials
  test('should show error on invalid credentials', async ({ page }) => {
    await page.locator('#username').fill('wrong'); // Enter invalid username
    await page.locator('#password').fill('credentials'); // Enter invalid password
    await page.locator('button[type="submit"]').click(); // Click login button

    const errorMsg = page.locator('.alert-danger'); // Locate the error message element
    await expect(errorMsg).toBeVisible(); // Assert error message is displayed
    await expect(errorMsg).toHaveText(/Invalid credentials/i); // Assert correct error message text

    await page.waitForTimeout(3000); // Pause for 3 seconds

    await page.close();

});
    
});
