# 🎭 Playwright BDD Framework

### Suriyaprakash

**AI-First Full Stack SDET & Mentor**

🔗 LinkedIn: [www.linkedin.com/in/suriyaprakash-r](http://www.linkedin.com/in/suriyaprakash-r)
📚 Interview Resources & PDFs: https://topmate.io/automation_made_easy/

---



# 🎭 Playwright BDD Framework

A production-ready **Playwright + Cucumber BDD** test automation framework with Page Object Model, HTML reporting, and CI/CD integration.

---

## 📁 Project Structure

```
playwright-bdd/
├── features/               # Gherkin .feature files
│   └── login.feature
├── step-definitions/       # Step implementations
│   ├── common.steps.js     # Reusable generic steps
│   └── login.steps.js      # Feature-specific steps
├── pages/                  # Page Object Model
│   ├── BasePage.js         # Base class with helpers
│   ├── LoginPage.js        # Login page object
│   └── DashboardPage.js    # Dashboard page object
├── support/                # Framework internals
│   ├── world.js            # Custom Cucumber World (Playwright setup)
│   ├── hooks.js            # Before/After hooks + screenshots
│   ├── apiHelper.js        # REST API utility
│   ├── testData.js         # Test data utilities
│   └── report.js           # HTML report generator
├── config/
│   └── testdata/
│       └── users.json      # Test data files
├── reports/                # Generated reports (gitignored)
├── .github/workflows/      # GitHub Actions CI/CD
├── .env                    # Your credentials (gitignored)
├── .env.example            # Credentials template
└── cucumber.js             # Cucumber configuration
```

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
npx playwright install chromium   # or: firefox, webkit, --with-deps
```

### 2. Configure Credentials
```bash
cp .env.example .env
# Edit .env with your actual values
```

### 3. Update Selectors
Open the page objects and replace the placeholder selectors with your app's actual selectors:
- `pages/LoginPage.js` — username, password, login button selectors
- `pages/DashboardPage.js` — welcome message, logout button selectors

### 4. Run Tests
```bash
# Run all tests
npm test

# Run with browser visible
npm run test:headed

# Run by tag
npm run test:tag -- @smoke
npm run test:tag -- "@login and @smoke"

# Run specific profile (defined in cucumber.js)
npx cucumber-js --profile smoke
npx cucumber-js --profile regression

# Generate HTML report after test run
npm run test:report
```

---

## 🔧 Configuration

### `.env` Options

| Variable           | Description                          | Default    |
|--------------------|--------------------------------------|------------|
| `BASE_URL`         | Application URL                      | required   |
| `BROWSER`          | chromium / firefox / webkit          | chromium   |
| `HEADED`           | Show browser window                  | false      |
| `SLOW_MO`          | Delay between actions (ms)           | 0          |
| `DEFAULT_TIMEOUT`  | Element wait timeout (ms)            | 30000      |
| `ADMIN_USERNAME`   | Admin user email                     | required   |
| `ADMIN_PASSWORD`   | Admin user password                  | required   |

---

## 📝 Writing Tests

### Feature File
```gherkin
@myfeature @regression
Feature: My Feature

  @smoke
  Scenario: Happy path
    Given I am on the login page
    When I login as "admin"
    Then I should be redirected to the dashboard
```

### Step Definition
```javascript
When("I do something with {string}", async function (value) {
  // this.page   → Playwright page
  // this.browser → Playwright browser
  await this.page.locator('#element').fill(value);
});
```

### Page Object
```javascript
const BasePage = require("./BasePage");

class MyPage extends BasePage {
  constructor(page) {
    super(page);
    this.selectors = {
      myButton: '[data-testid="my-btn"]',
    };
  }

  async clickMyButton() {
    await this.click(this.selectors.myButton);
  }
}
module.exports = MyPage;
```

---

## 🏷️ Tags

| Tag          | Usage                          |
|--------------|--------------------------------|
| `@smoke`     | Critical path tests            |
| `@regression`| Full regression suite          |
| `@sanity`    | Post-deployment quick check    |
| `@negative`  | Negative test cases            |
| `@login`     | Login feature tests            |
| `@wip`       | Work in progress (skip in CI)  |

Run with tags:
```bash
npx cucumber-js --tags "@smoke and not @wip"
npx cucumber-js --tags "@smoke or @sanity"
```

---

## 📊 Reports

After running tests:
```bash
node support/report.js
# Open: reports/html-report/index.html
```

Reports include:
- Pass/fail summary with charts
- Step-level details
- Embedded screenshots on failure
- Environment metadata
- Execution duration

---

## 🔄 CI/CD (GitHub Actions)

Set these **secrets** in your GitHub repo (`Settings → Secrets → Actions`):

| Secret              | Value                    |
|---------------------|--------------------------|
| `BASE_URL`          | Your app URL             |
| `ADMIN_USERNAME`    | Admin login email        |
| `ADMIN_PASSWORD`    | Admin login password     |
| `STANDARD_USERNAME` | Standard user email      |
| `STANDARD_PASSWORD` | Standard user password   |

The workflow runs on every push/PR and supports manual trigger with tag and browser selection.

---

## 🛠️ Adding a New Feature

1. Create `features/my-feature.feature`
2. Create `pages/MyPage.js` (extend BasePage)
3. Create `step-definitions/my-feature.steps.js`
4. Add test data to `config/testdata/` if needed
5. Run: `npx cucumber-js --tags @myfeature`

---

## 🐛 Debugging

```bash
# Run headed with slow motion
HEADED=true SLOW_MO=500 npm test

# Run a single scenario
npx cucumber-js --tags "@smoke" --exit

# Use Playwright inspector
PWDEBUG=1 npm test
```
