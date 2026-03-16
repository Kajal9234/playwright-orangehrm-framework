// tests/loginTest.spec.js
// Import Playwright test
const { test } = require('@playwright/test');

// Import page object
const { LoginPage } = require('../pages/loginPage');

// Import test data
const data = require('../test-data/testData');

test('Verify OrangeHRM login', async ({ page }) => {

   
    // Navigate to application
    await page.goto('https://opensource-demo.orangehrmlive.com/', {
        waitUntil: 'domcontentloaded',
         timeout: 60000
    });

    // Create page object
    const loginPage = new LoginPage(page);

    // Perform login
    await loginPage.login(data.username, data.password);

    // Verify dashboard
    await loginPage.verifyDashboard();

});