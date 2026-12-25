import {test, expect} from '../fixtures/baseFixtures.js'
// import {ROUTES} from '../config/routes.config.js'
import {logger} from '../utils/logging/logger.js'

test('Login Functionality Test', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://www.saucedemo.com/');

    // Fill in the username and password fields
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");

    // Click the login button
    await page.click('#login-button');

    // Assert that the user is redirected to the dashboard
    // await expect(page).toHaveURL(ROUTES.INVENTRY);

});

test.only("login using fixture",async ({loginPage})=>{

    loginPage.goto();
   await loginPage.login("standard_user","secret_sauce")
     logger.info(`Opened login page: ${loginPage.page.url()}`);

})
