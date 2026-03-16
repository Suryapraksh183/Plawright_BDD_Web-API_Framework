const BasePage = require("./BasePage");

class DashboardPage extends BasePage {
  constructor(page) {
    super(page);

    // ── Selectors ── replace with your app's actual selectors ──
    this.selectors = {
      welcomeMessage:  '[data-testid="welcome-msg"]', // or 'h1.welcome'
      userAvatar:      '[data-testid="user-avatar"]',
      logoutButton:    '[data-testid="logout-btn"]',
      navMenu:         '[data-testid="nav-menu"]',
      pageTitle:       'h1',
    };
  }

  async isLoaded() {
    return await this.isVisible(this.selectors.welcomeMessage);
  }

  async getWelcomeText() {
    return await this.getText(this.selectors.welcomeMessage);
  }

  async logout() {
    await this.click(this.selectors.userAvatar);
    await this.click(this.selectors.logoutButton);
  }

  async navigateTo(menuItem) {
    await this.click(`${this.selectors.navMenu} [data-label="${menuItem}"]`);
    await this.waitForPageLoad();
  }
}

module.exports = DashboardPage;
