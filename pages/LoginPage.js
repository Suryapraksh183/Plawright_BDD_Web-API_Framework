const BasePage = require("./BasePage");

class LoginPage extends BasePage {
  constructor(page) {
    super(page);

    // ── Selectors ── replace with your app's actual selectors ──
    this.selectors = {
      usernameInput:    '[data-testid="username"]',   // or '#username', '[name="email"]'
      passwordInput:    '[data-testid="password"]',   // or '#password'
      loginButton:      '[data-testid="login-btn"]',  // or 'button[type="submit"]'
      errorMessage:     '[data-testid="error-msg"]',  // or '.error', '.alert-danger'
      forgotPasswordLink: 'a[href*="forgot"]',
      rememberMeCheckbox: '[data-testid="remember-me"]',
    };
  }

  async goto() {
    await this.navigate("/login");          // adjust path as needed
  }

  async login(username, password) {
    await this.fill(this.selectors.usernameInput, username);
    await this.fill(this.selectors.passwordInput, password);
    await this.click(this.selectors.loginButton);
  }

  async loginWithEnvCreds(role = "admin") {
    const creds = {
      admin: {
        username: process.env.ADMIN_USERNAME,
        password: process.env.ADMIN_PASSWORD,
      },
      standard: {
        username: process.env.STANDARD_USERNAME,
        password: process.env.STANDARD_PASSWORD,
      },
    };
    const { username, password } = creds[role] || creds.standard;
    await this.login(username, password);
  }

  async getErrorMessage() {
    return await this.getText(this.selectors.errorMessage);
  }

  async isErrorVisible() {
    return await this.isVisible(this.selectors.errorMessage);
  }

  async clickForgotPassword() {
    await this.click(this.selectors.forgotPasswordLink);
  }
}

module.exports = LoginPage;
