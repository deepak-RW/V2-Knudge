class LoginPage {
  constructor(page) {
    this.page = page;

    // Login page locators
    this.emailInput = page.locator('input[type="email"]');
    this.passwordInput = page.locator('input[type="password"]');
    this.signInButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator('[role="alert"]');
     this.keepMeSignedInCheckbox = page.getByLabel(/keep me signed in/i);
  


    // Post-login locator (change if selector differs)
    this.userAvatar = page.locator('[data-testid="user-avatar"]');
  }

  async goto() {
    await this.page.goto('https://dev.knowledgenudge.ai');
  }

  async login(email, password) {
    if (email !== '') {
      await this.emailInput.fill(email);
    }
    if (password !== '') {
      await this.passwordInput.fill(password);
    }
    await this.signInButton.click();
  }
}

module.exports = LoginPage;
