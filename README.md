
# Daraz Playwright Login Automation

## Project Overview
This project focuses on automating the login functionality of the Daraz Nepal website using Playwright and JavaScript.

The purpose of this project is to practice software testing concepts and browser automation by testing different login scenarios on a real-world web application.

## Application Under Test
- **Website:** https://www.daraz.com.np/
- **Module:** Login
- **Testing Type:** UI Automation Testing
- **Automation Tool:** Playwright
- **Programming Language:** JavaScript
- **Browser:** Chromium

## Tools and Technologies
- Playwright
- JavaScript
- Node.js
- Visual Studio Code
- Git and GitHub

## Test Scenarios

| Test Case ID | Test Scenario |
|---|---|
| LOGIN_001 | Verify that the login form is displayed |
| LOGIN_002 | Login using valid credentials |
| LOGIN_003 | Login using an invalid email |
| LOGIN_004 | Login using an incorrect password |
| LOGIN_005 | Login using invalid email and password |
| LOGIN_006 | Login with both fields empty |
| LOGIN_007 | Login with an empty Phone or Email field |
| LOGIN_008 | Login with an empty Password field |
| LOGIN_009 | Navigate from Login to Sign Up |

## Project Structure

```text
DarazLoginTest/
│
├── tests/
│   ├── daraz-homepage.spec.js
│   └── example.spec.js
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/sushikshaa/Daraz-Playwright-Login-Automation.git
```

### 2. Navigate to the project folder

```bash
cd Daraz-Playwright-Login-Automation
```

### 3. Install dependencies

```bash
npm install
```

### 4. Install Playwright browsers

```bash
npx playwright install
```

## Running the Tests

### Run all tests

```bash
npx playwright test
```

### Run tests in Chromium

```bash
npx playwright test --project=chromium
```

### Run tests in headed mode

```bash
npx playwright test --project=chromium --headed
```

### Run a specific test

```bash
npx playwright test --grep "LOGIN_001"
```

## Test Reports

To generate and view the HTML report:

```bash
npx playwright show-report
```

## Playwright Features Practiced

- Locators using `getByRole()`, `getByPlaceholder()` and `getByText()`
- Browser navigation using `page.goto()`
- User interactions using `fill()` and `click()`
- Assertions using Playwright `expect()`
- Test organization using `test.describe()` and `test.beforeEach()`
- Test steps using `test.step()`
- Test annotations
- Test execution and HTML reporting

## Notes

- Valid login testing requires an authorized Daraz test account.
- Test credentials are supplied through environment variables and are not hardcoded in the project.
- Some negative test assertions are still being refined based on the actual application's validation behavior.
- This project is intended for learning and testing purposes.

## Author

**Sushiksha Prasai**

GitHub: https://github.com/sushikshaa
