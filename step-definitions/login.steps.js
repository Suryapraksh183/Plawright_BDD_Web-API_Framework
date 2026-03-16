const { Given, When, Then } = require("@cucumber/cucumber");
const { expect } = require("playwright/test");
const LoginPage = require("../pages/LoginPage");
const DashboardPage = require("../pages/DashboardPage");

// ── Given ──────────────────────────────────────────────────────

Given("I am on the login page", async function () {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.goto();
});

// ── When ───────────────────────────────────────────────────────

When("I enter username {string} and password {string}", async function (username, password) {
  this.loginPage = this.loginPage || new LoginPage(this.page);
  await this.loginPage.fill(this.loginPage.selectors.usernameInput, username);
  await this.loginPage.fill(this.loginPage.selectors.passwordInput, password);
});

When("I click the login button", async function () {
  await this.loginPage.click(this.loginPage.selectors.loginButton);
});

When("I login as {string}", async function (role) {
  this.loginPage = this.loginPage || new LoginPage(this.page);
  await this.loginPage.loginWithEnvCreds(role);
});

When("I click the logout button", async function () {
  this.dashboardPage = new DashboardPage(this.page);
  await this.dashboardPage.logout();
});

// ── Then ───────────────────────────────────────────────────────

Then("I should be redirected to the dashboard", async function () {
  this.dashboardPage = new DashboardPage(this.page);
  // Adjust URL pattern to match your app
  await this.loginPage.waitForURL("**/dashboard**");
  const isLoaded = await this.dashboardPage.isLoaded();
  expect(isLoaded).toBeTruthy();
});

Then("I should see a welcome message", async function () {
  const welcomeText = await this.dashboardPage.getWelcomeText();
  expect(welcomeText).toBeTruthy();
});

Then("I should see an error message", async function () {
  const isErrorVisible = await this.loginPage.isErrorVisible();
  expect(isErrorVisible).toBeTruthy();
});

Then("I should be redirected to the login page", async function () {
  await this.loginPage.waitForURL("**/login**");
  const currentURL = await this.loginPage.getURL();
  expect(currentURL).toContain("login");
});
