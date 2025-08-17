import { Given, When, Then } from '@cucumber/cucumber';
import { pageFixture } from './hooks/browserContextFixture';
import logger from '../logger/logger';


const url = "https://webdriveruniversity.com/"

Given('I navigate to the webdriveruniversity homepage', async () => {
    //access url
    try {
        //Access URL
        await pageFixture.page.goto(url);
        logger.info('Accessing URL: ' + url);
        //throw new Error('Simulating an error during navigation');
    } catch (error: any) {
        logger.error('An error has occurred: ' + error.message);
    }
});


When('I click on the contact us button', async () => {
    await pageFixture.page.locator("#contact-us").click();
    logger.info('Clicked on the contact us button');
});




