const { Given, When, Then } = require("@cucumber/cucumber");
const { expect } = require("playwright/test");

// ── Navigation ─────────────────────────────────────────────────

Given("I navigate to {string}", async function (path) {
  await this.page.goto(path);
  await this.page.waitForLoadState("networkidle");
});

Given("I am on the {string} page", async function (pageName) {
  const routes = {
    home:      "/",
    login:     "/login",
    register:  "/register",
    dashboard: "/dashboard",
    profile:   "/profile",
    settings:  "/settings",
    // Add more routes as needed
  };
  const route = routes[pageName.toLowerCase()] || `/${pageName.toLowerCase()}`;
  await this.page.goto(route);
  await this.page.waitForLoadState("networkidle");
});

// ── Generic UI ─────────────────────────────────────────────────

When("I click on {string}", async function (selector) {
  await this.page.locator(selector).click();
});

When("I click the button {string}", async function (buttonText) {
  await this.page.getByRole("button", { name: buttonText }).click();
});

When("I click the link {string}", async function (linkText) {
  await this.page.getByRole("link", { name: linkText }).click();
});

When("I type {string} into {string}", async function (text, selector) {
  await this.page.locator(selector).fill(text);
});

When("I clear and type {string} into {string}", async function (text, selector) {
  await this.page.locator(selector).clear();
  await this.page.locator(selector).fill(text);
});

When("I select {string} from {string}", async function (option, selector) {
  await this.page.locator(selector).selectOption(option);
});

When("I press {string}", async function (key) {
  await this.page.keyboard.press(key);
});

When("I scroll to the bottom of the page", async function () {
  await this.page.keyboard.press("End");
});

When("I wait for {int} seconds", async function (seconds) {
  await this.page.waitForTimeout(seconds * 1000);
});

// ── Assertions ─────────────────────────────────────────────────

Then("the page title should be {string}", async function (expectedTitle) {
  const title = await this.page.title();
  expect(title).toContain(expectedTitle);
});

Then("the URL should contain {string}", async function (urlPart) {
  const currentURL = this.page.url();
  expect(currentURL).toContain(urlPart);
});

Then("I should see the text {string}", async function (text) {
  await expect(this.page.getByText(text)).toBeVisible();
});

Then("I should not see the text {string}", async function (text) {
  await expect(this.page.getByText(text)).not.toBeVisible();
});

Then("the element {string} should be visible", async function (selector) {
  await expect(this.page.locator(selector)).toBeVisible();
});

Then("the element {string} should not be visible", async function (selector) {
  await expect(this.page.locator(selector)).not.toBeVisible();
});

Then("the element {string} should be enabled", async function (selector) {
  await expect(this.page.locator(selector)).toBeEnabled();
});

Then("the element {string} should be disabled", async function (selector) {
  await expect(this.page.locator(selector)).toBeDisabled();
});

Then("the element {string} should contain text {string}", async function (selector, text) {
  await expect(this.page.locator(selector)).toContainText(text);
});

Then("the input {string} should have value {string}", async function (selector, value) {
  await expect(this.page.locator(selector)).toHaveValue(value);
});

Then("I take a screenshot", async function () {
  const screenshot = await this.page.screenshot({ fullPage: true });
  await this.attach(screenshot, "image/png");
});
