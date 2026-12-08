import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/')
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Dialog').click()

})

test('Auto waiting', async ({ page }) => { 
    const dialogWithDelayForm = page.locator('nb-card', { hasText: 'Open Dialog with Delay' })
    await dialogWithDelayForm.getByRole('button', { name: '3 seconds' }).click()

    const dialogContainer = page.locator('nb-dialog-container')
    // await dialogContainer.getByRole('button', { name: 'Ok' }).click()

    // const dialogHeaderText = await dialogContainer.locator('nb-card-header').textContent()
    const dialogHeaderText = await dialogContainer.locator('nb-card-header').allTextContents()
    expect(dialogHeaderText).toEqual('Friendly reminder') 
})

test('Alternative waiting', async ({ page }) => { 
    const dialogWithDelayForm = page.locator('nb-card', { hasText: 'Open Dialog with Delay' })
    await dialogWithDelayForm.getByRole('button', { name: '3 seconds' }).click()
    const dialogContainer = page.locator('nb-dialog-container')

    //wait for the element to be visible

    // await dialogContainer.waitFor()
    // await page.waitForSelector('nb-dialog-container')

    // WAIT API RESPONSE
    // await page.waitForResponse('**/delay/*')

    //WAIT FOR LOAD STATE (not recommended)
    //await page.waitForLoadState('networkidle')

    //NEVER USED THIS HAAAHHA HARDCODED WAIT (flaky test)
    //await page.waitForTimeout(3500)

    

    // const dialogHeaderText = await dialogContainer.locator('nb-card-header').allTextContents()
    // expect(dialogHeaderText).toContain('Friendly reminder') 

    await expect(dialogContainer.locator('nb-card-header')).toHaveText('Friendly reminder')

})

test('Timeouts', async ({ page }) => {
    const dialogWithDelayForm = page.locator('nb-card', { hasText: 'Open Dialog with Delay' })
    await dialogWithDelayForm.getByRole('button', { name: '3 seconds' }).click()
    const dialogContainer = page.locator('nb-dialog-container')

    await dialogContainer.getByRole('button', {name: 'OK'}).click({timeout: 6000})
})