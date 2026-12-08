//this is sample structure for playwright test

import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
})

test('Locator syntax rules', async ({ page }) => {
    //find element by tag names
    page.locator("input")

    //find element by id (#)
    page.locator("#inputEmail1")

    //find class value (.)
    page.locator(".shape-rectangle")

    //find by any attributes []
    page.locator("[placeholder='Email']")

    //find by full class value
    page.locator("[class='input-full-width size-medium status-basic shape-rectangle nb-transition']")

    //find by several selectors
    page.locator("input[placeholder='Email'][nbinput]")

    // //find by xpath
    // page.locator("//*[@id='inputEmail1']")

    //find by text
    page.locator("text=Email")

    //find by exact text match
    page.locator(':text-is("Using the Grid")')
})

test('User-visible locators', async ({ page }) => {
    //find by role
    await page.getByRole('button', { name: 'Sign in' }).first().click()
    await page.getByRole('textbox', { name: 'Email' }).first().fill('test@test.com')

    await page.getByLabel('Email').first().fill('test@test.com')

    await page.getByPlaceholder('Jane Doe').fill('Ian Manabat')

    await page.getByText('Submit').first().click()

    await page.getByTestId('inputEmail1').fill('test@test.com')

    await page.getByTitle('Iot Dashboard').click()

})

test('Chaining locators', async ({ page }) => {
    await page.locator('nb-card').locator('nb-radio-group').locator(':text-is("Option 1")').click()
    await page.locator('nb-card nb-radio-group :text-is("Option 2")').click()

    await page.locator('nb-card').getByRole('button', { name: 'Sign In' }).first().click()
    
    //not recommended to use nth() because it is not stable, if the order of 
    // the elements change, the test will fail
    // await page.locator('nb-card').nth(3).getByRole('button').click()
})

test('Locating parent elements', async ({ page }) => {

    await page.locator('nb-card', {hasText: 'Using the Grid'}).getByRole('button').click()
    await page.locator('nb-card', {has: page.locator("#inputEmail1")}).getByRole('button').click()
    await page.locator('nb-card').filter({hasText: 'Using the Grid'}).getByRole('button').click()

    await page.locator('nb-card')
    .filter({has: page.locator("nb-checkbox")})
    .filter({hasText: ("Sign In")}).getByLabel('Email').fill('test@test.com')

    await page.getByText('Using the Grid').locator('..').getByRole('button').click()

    })

test('Revising locators', async ({ page }) => {
    const basicFormCard = page.locator('nb-card', {hasText: 'Basic form'})
    const emailInputField = basicFormCard.getByLabel('Email')

    await emailInputField.fill('test@test.com')  
    await basicFormCard.getByLabel('Password').fill('playwright')
    await basicFormCard.locator('nb-checkbox').click() 
    await basicFormCard.getByRole('button').click()

    await expect(emailInputField).toHaveValue('test@test.com')
})

test('Extracting values', async ({ page }) => {
    //extracting text content from a locator
    const basicFormCard = page.locator('nb-card', {hasText: 'Basic form'})
    const submitButtonText = await basicFormCard.getByRole('button').textContent()
    expect(submitButtonText).toEqual('Submit')

    //extracting text content from a muliple locator
    const allRadioButtonsValues = await page.locator('nb-radio').allTextContents()
    console.log(allRadioButtonsValues)
    expect(allRadioButtonsValues).toContain('Option 1')

    //extracting input field values
    const emailInputField = basicFormCard.getByRole('textbox', { name: 'Email' })
    await emailInputField.fill('test@test.com')
    const emailFieldValue = await emailInputField.inputValue()
    console.log(emailFieldValue)

    //extract attrubute values from a locator
    const emailplaceholderValue = await emailInputField.getAttribute('placeholder')
    console.log(emailplaceholderValue)
})

test('Assertions', async ({ page }) => {
    const basicFormSectionButton = page.locator('nb-card', { hasText: 'Basic form'}).getByRole('button')

    //Generic Assertions
    const value = 5
    expect(value).toEqual(5)

    const submitButtonText = await basicFormSectionButton.textContent()
    expect(submitButtonText).toEqual('Submit')

    //Locator assertions
    await expect(basicFormSectionButton).toHaveText('Submit')

    //Soft assertions
    await expect.soft(basicFormSectionButton).toHaveText('Submittttt')
    await basicFormSectionButton.click()
    })

test('Auto waiting', async ({ page }) => { 
    const dialogWithDelayForm = page.locator('nb-card', { hasText: 'Open Dialog with Delay' })
    await dialogWithDelayForm.getByRole('button', { name: '3 seconds' }).click()

    const dialogContainer = page.locator('nb-dialog-container')
    await dialogContainer.getByRole('button', { name: 'Ok' }).click()

    const dialogHeaderText = dialogContainer.locator('nb-card-header').textContent()
    expect(dialogHeaderText).toEqual('Friendly Reminder')
})

test('Generated test', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Email address'}).fill('test@test.com')
    await page.locator('#exampleInputPassword1').click();
    await page.locator('#exampleInputPassword1').fill('123456');
    await page.locator('.form-group > .status-basic > .label > .custom-checkbox').click();
    await page.getByRole('checkbox', { name: 'Check me out' }).check();
})