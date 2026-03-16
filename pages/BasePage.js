class BasePage {
  constructor(page) {
    this.page = page;
    this.timeout = parseInt(process.env.DEFAULT_TIMEOUT || "30000");
  }

  // ── Navigation ──────────────────────────────────────────────
  async navigate(path = "") {
    await this.page.goto(path);
    await this.waitForPageLoad();
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState("networkidle");
  }

  // ── Interactions ────────────────────────────────────────────
  async click(selector) {
    await this.page.locator(selector).waitFor({ state: "visible", timeout: this.timeout });
    await this.page.locator(selector).click();
  }

  async fill(selector, value) {
    await this.page.locator(selector).waitFor({ state: "visible", timeout: this.timeout });
    await this.page.locator(selector).clear();
    await this.page.locator(selector).fill(value);
  }

  async selectOption(selector, value) {
    await this.page.locator(selector).selectOption(value);
  }

  async check(selector) {
    await this.page.locator(selector).check();
  }

  async hover(selector) {
    await this.page.locator(selector).hover();
  }

  async pressKey(selector, key) {
    await this.page.locator(selector).press(key);
  }

  // ── Waits ────────────────────────────────────────────────────
  async waitForSelector(selector, state = "visible") {
    await this.page.locator(selector).waitFor({ state, timeout: this.timeout });
  }

  async waitForURL(urlPattern) {
    await this.page.waitForURL(urlPattern, { timeout: this.timeout });
  }

  async waitForText(text) {
    await this.page.getByText(text).waitFor({ state: "visible", timeout: this.timeout });
  }

  // ── Getters ──────────────────────────────────────────────────
  async getText(selector) {
    await this.waitForSelector(selector);
    return await this.page.locator(selector).textContent();
  }

  async getValue(selector) {
    await this.waitForSelector(selector);
    return await this.page.locator(selector).inputValue();
  }

  async getAttribute(selector, attr) {
    return await this.page.locator(selector).getAttribute(attr);
  }

  async getTitle() {
    return await this.page.title();
  }

  async getURL() {
    return this.page.url();
  }

  // ── Assertions ────────────────────────────────────────────────
  async isVisible(selector) {
    try {
      await this.page.locator(selector).waitFor({ state: "visible", timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async isEnabled(selector) {
    return await this.page.locator(selector).isEnabled();
  }

  async isChecked(selector) {
    return await this.page.locator(selector).isChecked();
  }

  // ── Utilities ─────────────────────────────────────────────────
  async screenshot(name) {
    await this.page.screenshot({
      path: `reports/screenshots/${name}_${Date.now()}.png`,
      fullPage: true,
    });
  }

  async scrollToElement(selector) {
    await this.page.locator(selector).scrollIntoViewIfNeeded();
  }

  async uploadFile(selector, filePath) {
    await this.page.locator(selector).setInputFiles(filePath);
  }

  async acceptDialog() {
    this.page.on("dialog", (dialog) => dialog.accept());
  }

  async executeScript(script) {
    return await this.page.evaluate(script);
  }
}

module.exports = BasePage;
