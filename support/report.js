const report = require("multiple-cucumber-html-reporter");
const path = require("path");

report.generate({
  jsonDir: "reports/",
  reportPath: "reports/html-report/",
  metadata: {
    browser: { name: process.env.BROWSER || "chromium", version: "latest" },
    device: "Desktop",
    platform: { name: process.platform },
  },
  customData: {
    title: "Test Execution Info",
    data: [
      { label: "Project", value: "Playwright BDD Framework" },
      { label: "Environment", value: process.env.ENV || "staging" },
      { label: "Execution Date", value: new Date().toLocaleString() },
      { label: "Base URL", value: process.env.BASE_URL || "N/A" },
    ],
  },
  disableLog: false,
  displayReportTime: true,
  displayDuration: true,
});

console.log("✅ HTML report generated at: reports/html-report/index.html");
