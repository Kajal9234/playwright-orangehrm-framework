// utils/basePage.js
// Import Playwright assertion library
const { expect } = require('@playwright/test');
class BasePage {

    constructor(page) {

        this.page = page;
    }

    // Reusable click function
    async click(locator) {

        await this.page.click(locator);
    }

    // Reusable text entry
    async type(locator, text) {

        await this.page.fill(locator, text);
    }

    // Wait for element
    async waitForElement(locator) {

      await expect(this.page.locator(locator)).toBeVisible();
    }

}

module.exports = { BasePage };