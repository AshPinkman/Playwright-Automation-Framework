import { Given, When, Then } from '@cucumber/cucumber';
import { pageFixture } from './hooks/browserContextFixture';
import { expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import logger from '../logger/logger';


When('I type a first name', async () => {
    await pageFixture.page.getByPlaceholder("First Name").fill("Ashfaq");
    logger.info('First name has been entered in the input field');
});


When('I type a last name', async () => {
    await pageFixture.page.getByPlaceholder("Last Name").fill("Parvez");
    logger.info('Last name has been entered in the input field');
});


When('I enter an email address', async () => {
    await pageFixture.page.getByPlaceholder("Email Address").fill("ashfaqparvez@gmail.com");
    logger.info('Email addresss has been entered in the input field');
});


When('I type a comment', async () => {
    await pageFixture.page.getByPlaceholder("Comments").fill("ashfaq is an achiever");
    logger.info('Comment has been entered in the input field');
});


When('I click on the submit button', async () => {
    await pageFixture.page.locator("input[value='SUBMIT']").click();
    logger.info('Submit button has been clicked');
});


Then('I should be presented with a successful contact us submission message', async () => {
    await pageFixture.page.waitForSelector('#contact_reply h1');

    //get the text from the h1 element
    const text = await pageFixture.page.innerText('#contact_reply h1');

    //use playwright's expect function to assert the text of the h1 element
    expect(text).toBe('Thank You for your Message!');

    logger.info('Successful contact us submission message is displayed');
});


Then('I should be presented with a unsuccessful contact us submission message', async () => {
    //wait for the <body> element
    await pageFixture.page.waitForSelector('body');

    //locate the <body> element
    const bodyElement = await pageFixture.page.locator('body');

    // extract text from the <body> element
    const bodyText = await bodyElement.textContent();

    expect(bodyText).toMatch(/Error: (all fields are required|Invalid email address)/);

    logger.info('Unsuccessful contact us submission message is displayed');
});


When('I type a specific first name {string}', async (firstName: string) => {
    await pageFixture.page.getByPlaceholder("First Name").fill(firstName);
    logger.info(`First name "${firstName}" has been entered in the input field`);
});


When('I type a specific last name {string}', async (lastName: string) => {
    await pageFixture.page.getByPlaceholder("Last Name").fill(lastName);
    logger.info(`Last name "${lastName}" has been entered in the input field`);
});


When('I enter a specific email address {string}', async (email: string) => {
    await pageFixture.page.getByPlaceholder("Email Address").fill(email);
    logger.info(`Email address "${email}" has been entered in the input field`);
});


When('I type a specific text {string} and a number {int} within the comment input field', async (word: string, number: number) => {
    await pageFixture.page.getByPlaceholder("Comments").fill(`${word} ${number}`);
    logger.info(`Comment "${word} ${number}" has been entered in the input field`);
});


When('I type a random first name', async () => {
    const randomFirstName = faker.person.firstName();
    await pageFixture.page.getByPlaceholder("First Name").fill(randomFirstName);
    logger.info(`Random first name "${randomFirstName}" has been entered in the input field`);
});


When('I type a random last name', async () => {
    const randomLastName = faker.person.lastName();
    await pageFixture.page.getByPlaceholder("Last Name").fill(randomLastName);
    logger.info(`Random last name "${randomLastName}" has been entered in the input field`);
});


When('I enter a random email address', async () => {
    const randomEmail = faker.internet.email();
    await pageFixture.page.getByPlaceholder("Email Address").fill(randomEmail);
    logger.info(`Random email address "${randomEmail}" has been entered in the input field`);
});


When('I type a first name {string} and a last name {string}', async (firstname: string, lastname: string) => {
    await pageFixture.page.getByPlaceholder("First Name").fill(firstname);
    await pageFixture.page.getByPlaceholder("Last Name").fill(lastname);
    logger.info(`First name "${firstname}" and last name "${lastname}" have been entered in the input fields`);
});


When('I type a email address {string} and a comment {string}', async (email: string, comment: string) => {
    await pageFixture.page.getByPlaceholder("Email Address").fill(email);
    await pageFixture.page.getByPlaceholder("Comments").fill(comment);
    logger.info(`Email address "${email}" and comment "${comment}" have been entered in the input fields`);
});


Then('I should be presented with header text {string}', async (header: string) => {
    //wait for the target element
    await pageFixture.page.waitForSelector("//h1 | //body", {state: 'visible'});

    //get all the elements
    const elements = await pageFixture.page.locator("//h1 | //body").elementHandles();
    let foundElementText = '';

    //loop through each of the elements
    for(let element of elements){
        //get inner text of the element
        let text = await element.innerText();

        //if statement to check whether text includes expected text
        if(text.includes(header)){
          foundElementText = text;
          break;
        }
    }

    //perform an assertion
    expect(foundElementText).toContain(header);

    logger.info(`Header text "${header}" is displayed`);
});
