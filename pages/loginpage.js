// pages/loginPage.js

// Import locators
const { loginLocators } = require('../locators/loginLocators');

// Import base page
const { BasePage } = require('../utils/basePage');

class LoginPage extends BasePage {

    constructor(page) {

        super(page);

        // Assign locators
        this.username = loginLocators.usernameField;
        this.password = loginLocators.passwordField;
        this.loginBtn = loginLocators.loginButton;
        this.dashboard = loginLocators.dashboardHeader;
    }

    // Perform login
    async login(username, password) {

        // Enter username
        await this.type(this.username, username);

        // Enter password
        await this.type(this.password, password);

        // Wait for navigation after clicking login
        await Promise.all([
            this.page.waitForNavigation(),
            this.click(this.loginBtn)
        ]);
    }

    // Verify dashboard
    async verifyDashboard() {

        await this.waitForElement(this.dashboard);
    }

}

module.exports = { LoginPage };