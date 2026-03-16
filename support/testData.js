const fs = require("fs");
const path = require("path");

class TestData {
  /**
   * Load JSON test data from /config/testdata/ folder
   * Usage: TestData.load("users") => reads config/testdata/users.json
   */
  static load(fileName) {
    const filePath = path.join(process.cwd(), "config", "testdata", `${fileName}.json`);
    if (!fs.existsSync(filePath)) {
      throw new Error(`Test data file not found: ${filePath}`);
    }
    return JSON.parse(fs.readFileSync(filePath, "utf-8"));
  }

  /** Generate random email for test signups */
  static randomEmail(prefix = "test") {
    return `${prefix}_${Date.now()}@mailtest.com`;
  }

  /** Generate random string of given length */
  static randomString(length = 8) {
    return Math.random().toString(36).substring(2, 2 + length);
  }

  /** Generate random number between min and max */
  static randomNumber(min = 1, max = 1000) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /** Get today's date in YYYY-MM-DD format */
  static today() {
    return new Date().toISOString().split("T")[0];
  }

  /** Get a future date N days from now */
  static futureDate(daysFromNow = 7) {
    const date = new Date();
    date.setDate(date.getDate() + daysFromNow);
    return date.toISOString().split("T")[0];
  }
}

module.exports = TestData;
