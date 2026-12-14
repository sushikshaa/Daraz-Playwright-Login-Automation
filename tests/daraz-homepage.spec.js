
const { test, expect } = require('@playwright/test');

// Daraz Nepal homepage
const BASE_URL = 'https://www.daraz.com.np/';

// Use authorized test credentials from environment variables.
// Never hardcode your personal account credentials.
const validUser = {
    email: process.env.DARAZ_TEST_EMAIL,
    password: process.env.DARAZ_TEST_PASSWORD
};

// Locators
const emailField = page =>
    page.getByPlaceholder('Please enter your Phone or Email');

const passwordField = page =>
    page.getByPlaceholder('Please enter your password');

const loginButton = page =>
    page.getByRole('button', { name: 'LOGIN' });

// Open homepage and display the login form
async function openLoginPage(page) {
    await test.step('Open Daraz homepage', async () => {
        await page.goto(BASE_URL, {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });
    });

    await test.step('Click Login on homepage', async () => {
        const homepageLogin = page.getByRole('link', {
            name: 'Login'
        });

        await expect(homepageLogin).toBeVisible({
            timeout: 15000
        });

        await homepageLogin.click();
    });

    await test.step('Verify login form is displayed', async () => {
        await expect(emailField(page)).toBeVisible({
            timeout: 15000
        });

        await expect(passwordField(page)).toBeVisible({
            timeout: 15000
        });

        await expect(loginButton(page)).toBeVisible();
    });
}

// Login test scenarios
test.describe('Daraz Login Module', () => {

    test.beforeEach(async ({ page }) => {
        test.setTimeout(90000);
        await openLoginPage(page);
    });

    // LOGIN_001: Verify login form
    test('LOGIN_001 - Verify login form is displayed', async ({ page }) => {

        test.info().annotations.push({
            type: 'Test Type',
            description: 'UI Verification'
        });

        await expect(emailField(page)).toBeVisible();
        await expect(passwordField(page)).toBeVisible();
        await expect(loginButton(page)).toBeVisible();

        await expect(
            page.getByText('Forgot password?', { exact: true })
        ).toBeVisible();

        await expect(
            page.getByText('Sign up', { exact: true }).last()
        ).toBeVisible();
    });

    // LOGIN_002: Login using valid credentials
    test('LOGIN_002 - Login using valid credentials', async ({ page }) => {

        test.skip(
            !validUser.email || !validUser.password,
            'Requires an authorized Daraz test account'
        );

        test.info().annotations.push({
            type: 'Test Type',
            description: 'Positive Testing'
        });

        await test.step('Enter valid credentials', async () => {
            await emailField(page).fill(validUser.email);
            await passwordField(page).fill(validUser.password);
        });

        await test.step('Submit login form', async () => {
            await loginButton(page).click();
        });

        // Add the success assertion after observing
        // the actual result of a successful login.
    });

    // LOGIN_003: Invalid email
    test('LOGIN_003 - Login using an invalid email', async ({ page }) => {

        test.info().annotations.push({
            type: 'Test Type',
            description: 'Negative Testing'
        });

        await emailField(page).fill('invalid-email-example');
        await passwordField(page).fill('WrongPassword123');

        await loginButton(page).click();

        // Temporary UI checks. Replace with an assertion
        // for the actual validation/error message after observing it.
        await expect(emailField(page)).toBeVisible();
        await expect(passwordField(page)).toBeVisible();
    });

    // LOGIN_004: Incorrect password
    test('LOGIN_004 - Login using an incorrect password', async ({ page }) => {

        test.info().annotations.push({
            type: 'Test Type',
            description: 'Negative Testing'
        });

        test.skip(
            !validUser.email,
            'Requires an authorized test email'
        );

        await emailField(page).fill(validUser.email);
        await passwordField(page).fill('WrongPassword123');

        await loginButton(page).click();

        // Temporary UI checks. Replace with an assertion
        // for the actual error message after observing it.
        await expect(emailField(page)).toBeVisible();
        await expect(passwordField(page)).toBeVisible();
    });

    // LOGIN_005: Invalid email and password
    test('LOGIN_005 - Login using invalid email and password', async ({ page }) => {

        test.info().annotations.push({
            type: 'Test Type',
            description: 'Negative Testing'
        });

        await emailField(page).fill('wrong@example.com');
        await passwordField(page).fill('WrongPassword123');

        await loginButton(page).click();

        // Temporary UI checks. Replace with an assertion
        // for the actual error message after observing it.
        await expect(emailField(page)).toBeVisible();
        await expect(passwordField(page)).toBeVisible();
    });

    // LOGIN_006: Both fields empty
    test('LOGIN_006 - Login with both fields empty', async ({ page }) => {

        test.info().annotations.push({
            type: 'Test Type',
            description: 'Negative Testing'
        });

        await loginButton(page).click();

        await expect(emailField(page)).toBeVisible();
        await expect(passwordField(page)).toBeVisible();

        await expect(emailField(page)).toHaveValue('');
        await expect(passwordField(page)).toHaveValue('');
    });

    // LOGIN_007: Empty email field
    test('LOGIN_007 - Login with empty Phone or Email field', async ({ page }) => {

        test.info().annotations.push({
            type: 'Test Type',
            description: 'Negative Testing'
        });

        await passwordField(page).fill('WrongPassword123');

        await loginButton(page).click();

        await expect(emailField(page)).toBeVisible();
        await expect(emailField(page)).toHaveValue('');
    });

    // LOGIN_008: Empty password field
    test('LOGIN_008 - Login with empty password field', async ({ page }) => {

        test.info().annotations.push({
            type: 'Test Type',
            description: 'Negative Testing'
        });

        await emailField(page).fill('test@example.com');

        await loginButton(page).click();

        await expect(passwordField(page)).toBeVisible();
        await expect(passwordField(page)).toHaveValue('');
    });

    // LOGIN_009: Navigate to Sign Up
    test('LOGIN_009 - Navigate from Login to Sign Up', async ({ page }) => {

        test.info().annotations.push({
            type: 'Test Type',
            description: 'Navigation Testing'
        });

        await page.getByText('Sign up', {
            exact: true
        }).last().click();

        // This is a basic visibility check.
        // A unique registration-form assertion should be added
        // after inspecting the actual Sign Up page.
        await expect(
            page.getByText(/sign up/i).last()
        ).toBeVisible();
    });

});
