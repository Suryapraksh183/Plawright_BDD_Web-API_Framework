require("dotenv").config();
const { setWorldConstructor, World } = require("@cucumber/cucumber");
const { chromium, firefox, webkit } = require("playwright");

class PlaywrightWorld extends World {
  constructor(options) {
    super(options);
    this.browser = null;
    this.context = null;
    this.page = null;
  }

  async openBrowser() {
    const browserName = process.env.BROWSER || "chromium";
    const headless = process.env.HEADED !== "true";
    const slowMo = parseInt(process.env.SLOW_MO || "0");

    const browsers = { chromium, firefox, webkit };
    this.browser = await browsers[browserName].launch({ headless, slowMo });

    this.context = await this.browser.newContext({
      baseURL: process.env.BASE_URL,
      viewport: { width: 1280, height: 720 },
      ignoreHTTPSErrors: true,
      recordVideo: process.env.RECORD_VIDEO === "true"
        ? { dir: "reports/videos/" }
        : undefined,
    });

    this.context.setDefaultTimeout(parseInt(process.env.DEFAULT_TIMEOUT || "30000"));
    this.page = await this.context.newPage();
    return this.page;
  }

  async closeBrowser() {
    if (this.page) await this.page.close();
    if (this.context) await this.context.close();
    if (this.browser) await this.browser.close();
  }

  async takeScreenshot(name) {
    if (this.page) {
      return await this.page.screenshot({ path: `reports/screenshots/${name}.png`, fullPage: true });
    }
  }
}

setWorldConstructor(PlaywrightWorld);
