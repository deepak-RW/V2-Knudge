const { test, expect } = require('@playwright/test');
const LoginPage = require('./pages/LoginPage');
const loginData = require('./testData/mail');

test.describe('Sign In Page Automation', () => {
  let loginPage;

  // This runs before every test case to reduce code duplication
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('TC01 - Invalid email + valid password', async () => {
    await loginPage.login(
      loginData.invalidEmail.email,
      loginData.invalidEmail.password
    );
    await expect(loginPage.errorMessage).toBeVisible();
  });

  test('TC02 - Valid email + invalid password', async () => {
    await loginPage.login(
      loginData.invalidPassword.email,
      loginData.invalidPassword.password
    );
    await expect(loginPage.errorMessage).toBeVisible();
  });

  test('TC03 - Invalid email format', async () => {
    await loginPage.login(
      loginData.invalidEmailFormat.email,
      loginData.invalidEmailFormat.password
    );
    await expect(loginPage.errorMessage).toBeVisible();
  });

  test('TC04 - Empty email and password', async () => {
    await loginPage.login(
      loginData.emptyEmailAndPassword.email,
      loginData.emptyEmailAndPassword.password
    );
    await expect(loginPage.errorMessage).toBeVisible();
  });

  test('TC05 - Empty email', async () => {
    await loginPage.login(
      loginData.emptyEmail.email,
      loginData.emptyEmail.password
    );
    await expect(loginPage.errorMessage).toBeVisible();
  });

  test('TC06 - Empty password', async () => {
    await loginPage.login(
      loginData.emptyPassword.email,
      loginData.emptyPassword.password
    );
    await expect(loginPage.errorMessage).toBeVisible();
  });

  test('TC07 - Login with valid credentials', async ({ page }) => {
    await Promise.all([
      page.waitForResponse(resp =>
        resp.url().includes('/api/auth/session') &&
        resp.status() === 200
      ),
      loginPage.login(
        loginData.validUser.email,
        loginData.validUser.password
      )
    ]);

  });
  test('TC08 - Enable Keep me signed in checkbox', async ({ page }) => {

    await expect(loginPage.keepMeSignedInCheckbox).toBeVisible();

    // Click checkbox
    await loginPage.keepMeSignedInCheckbox.check();

    // Verify checkbox is checked
    await expect(loginPage.keepMeSignedInCheckbox).toBeChecked();
  });
  /*test('TC09 - Logout from application', async ({ page }) => {
    // 1. Wait for network to be quiet
    await page.waitForLoadState('networkidle');

    // 2. Locate the profile button (using the user icon class which is more stable)
    const profileButton = page.locator('button:has(.lucide-user)');

    // 3. Ensure button is visible and click it
    await profileButton.waitFor({ state: 'visible', timeout: 15000 });
    await profileButton.click();

    // 4. Click Sign Out (Playwright automatically waits for visibility when clicking)
    const signOutBtn = page.getByText('Sign Out', { exact: true });
    await signOutBtn.click();

    // 5. Verify logout
    await expect(page).toHaveURL(/.*login/);
  });*/

});