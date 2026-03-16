const { Before, After, AfterStep, Status } = require("@cucumber/cucumber");
const fs = require("fs");
const path = require("path");

// Ensure screenshot dir exists
const screenshotDir = path.join(process.cwd(), "reports/screenshots");
if (!fs.existsSync(screenshotDir)) fs.mkdirSync(screenshotDir, { recursive: true });

Before(async function (scenario) {
  this.scenarioName = scenario.pickle.name.replace(/[^a-z0-9]/gi, "_").toLowerCase();
  await this.openBrowser();
});

After(async function (scenario) {
  if (scenario.result?.status === Status.FAILED) {
    try {
      const screenshot = await this.page.screenshot({ fullPage: true });
      await this.attach(screenshot, "image/png");
    } catch (e) {
      console.error("Could not take failure screenshot:", e.message);
    }
  }
  await this.closeBrowser();
});

// Capture screenshot on each failed step (optional - comment out if too verbose)
AfterStep(async function (step) {
  if (step.result?.status === Status.FAILED) {
    try {
      const screenshot = await this.page.screenshot({ fullPage: true });
      await this.attach(screenshot, "image/png");
    } catch (_) {}
  }
});
