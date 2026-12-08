import { expect, test, Dialog } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/')
    })

test.describe('Form Layout page', () => {

    test.beforeEach(async ({ page }) => {
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
})

    test('Input fields', async({ page }) => {
        const usingTheGridEmailInput = page.locator('nb-card', {hasText: "Using the Grid"}).getByRole('textbox', {name: "Email"})
        await usingTheGridEmailInput.fill('test@test.com')
        await usingTheGridEmailInput.clear()
        await usingTheGridEmailInput.pressSequentially('test2@test.com', {delay: 500})

        //extract the value
        const inputValue = await usingTheGridEmailInput.inputValue()

        //assertions
        await expect(usingTheGridEmailInput).toHaveValue('test2@test.com')
        await expect(usingTheGridEmailInput).toHaveValue(/test.com/)
    })

    //radio buttons

    test('radio buttons', async ({ page }) => {
    const usingTheGridForm = page.locator('nb-card', {hasText: "Using the Grid"})
    // await usingTheGridForm.getByLabel('Option 1').check({force: true})
    
    await usingTheGridForm.getByRole('radio', {name: "Option 2"}).check({force: true})

    // const radioStatus = await usingTheGridForm.getByRole('radio', {name: "Option 2"}).isChecked()
    // expect(radioStatus).toBeTruthy()
    
    //recommended
    await expect(usingTheGridForm.getByRole('radio', {name: "Option 2"})).toBeChecked()
})

    test('checkboxes', async ({ page }) => {
        await page.getByText('Modal & Overlays').click()
        await page.getByText('Toastr').click()

        await page.getByRole('checkbox', {name: 'Hide on click'}).check({force: true})
        await page.getByRole('checkbox', {name: 'Show toast with icon'}).check({force: true})

        //check all textboxes
        const allBoxes = page.getByRole('checkbox')
        for(const box of await allBoxes.all()){
            await box.check({force:true})
            await expect(box).toBeChecked()
        }
    })

    test('list and dropdowns', async ({ page }) => {
        await page.getByText('Modal & Overlays').click()
        await page.getByText('Toastr').click()
        
        //standard dropdown
        await page.locator('.form-group', {hasText: 'Toast type'}).getByRole('combobox').selectOption('info')
        await expect(page.getByRole('combobox')).toHaveValue('info')

        //custom dropdowns
        await page.locator('.form-group', {hasText: 'Position'}).locator('nb-select').click()

        //option 1
        //await page.getByRole('list').getByText('bottom-end').click()
        
        //option 2
        await page.locator('nb-option', {hasText: 'bottom-end'}).click()
 
        await expect(page.locator('.form-group', {hasText: 'Position'}).locator('nb-select'))
        .toHaveText('bottom-end')

        //looping through the list
        const positionDropdownField = page.locator('.form-group', {hasText: 'Position'}).locator('nb-select')

        await positionDropdownField.click()
        const allListValues = await page.locator('nb-option').allTextContents()
        for(const listValue of allListValues){
            await page.locator('nb-option', {hasText: listValue}).click()
            await expect(positionDropdownField).toHaveText(listValue)
            await positionDropdownField.click()

    }
})

    test('tooltips', async ({ page }) => {
        await page.getByText('Modal & Overlays').click()
        await page.getByText('Tooltip').click()

        await page.getByRole('button', {name: 'Top'}).hover()
        await expect(page.getByRole('tooltip')).toHaveText('This is a tooltip')
    })

    test('dialogue boxes', async ({ page }) => {
        await page.getByText('Tables & Data').click()
        await page.getByText('Smart Table').click()

        page.on('dialog', async dialog => {
            expect(dialog.message()).toEqual('Are you sure you want to delete?')
            await dialog.accept()
        })

        await page.locator('tr', {hasText: 'mdo@gmail.com'}).locator('nb-trash').click()
        await expect(page.locator('tr', {hasText: 'mdo@gmail.com'})).not.toBeVisible()
        })

    test('web tables', async ({ page }) => {
        await page.getByText('Tables & Data').click()
        await page.getByText('Smart Table').click()
        
        //how to select row by any visible text
        const tableRowByEmail = page.getByRole('row', {name: 'twitter@outlook.com'})
        await tableRowByEmail.locator('.nb-edit').click()

        await tableRowByEmail.getByPlaceholder('Age').fill('35')
        await tableRowByEmail.locator('.nb-checkmark').click()

        //data table validation
        await expect(tableRowByEmail.locator('td').last()).toHaveText('35')

        //get row by specific column value
        const tableRowById = page.getByRole('row').filter({has: page.getByRole('cell').nth(1).getByText('10')})
        await tableRowById.locator('.nb-edit').click()

        await page.locator('tbody').getByPlaceholder('E-mail').fill('test@test.com')
        await page.locator('tbody').locator('.nb-checkmark').click()

        //validation
        await expect(tableRowById.locator('td').nth(5)).toHaveText('test@test.com')

        //loop through table rows
        //it is for filtering columns

        const ages = ["20","30","40","200"]

        for (let age of ages) {
            await page.getByPlaceholder('Age').fill(age)

            if (age == "200") {
                await expect(page.locator('tbody')).toContainText('No data found')
            } else {
                await expect(page.locator('tbody tr').first().locator('td').last()).toHaveText(age)
                const allTableRows = await page.locator('tbody tr').all()
                for (let row of allTableRows) {
                    await expect(row.locator('td').last()).toHaveText(age)
                }
            }
        }
    })


    //search js date in the chrome for reference
    test('date picker', async ({ page }) => {
        await page.getByText('Forms').click()
        await page.getByText('Datepicker').click()

        const calendarInputField = page.getByPlaceholder('Form Picker')
        await calendarInputField.click()

        //date logic
        const date = new Date();
        date.setDate(date.getDate() + 100)
        const expectedDay = date.getDate().toString()
        const expectedMonth = date.toLocaleString('En-US', {month: 'short'})
        const expectedMonthLong = date.toLocaleString('En-US', {month: 'long'})
        const expectedYear = date.getFullYear()
        const expectedDate = `${expectedMonth} ${expectedDay}, ${expectedYear}`

        let currentMonthAndYear = await page.locator('nb-calendar-view-mode').textContent()
        const expectedMonthAndYear = `${expectedMonthLong} ${expectedYear}`

        while(!currentMonthAndYear?.includes(expectedMonthAndYear)){
            await page.locator('.next-month').click()
            currentMonthAndYear = await page.locator('nb-calendar-view-mode').textContent()

        }
        //date assertion
        await page.locator('.day-cell:not(.bounding-month)').getByText(expectedDay, { exact: true }).click()
        await expect(calendarInputField).toHaveValue(expectedDate)
    }) 
})

test('sliders', async ({ page }) => {
        // const tempGauge = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger circle')
        // await tempGauge.evaluate(element => {
        //     element.setAttribute('cy', '232.630')
        //     element.setAttribute('cy', '232.630')
        // })
        //  await tempGauge.click()

        //mouse movement
        const tempBox = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger')
        await tempBox.scrollIntoViewIfNeeded()

        const box = await tempBox.boundingBox()
        const x = box?.x + box?.width / 2
        const y = box?.y + box?.height / 2

        await page.mouse.move(x, y)
        await page.mouse.down()
        await page.mouse.move(x+100, y)
        await page.mouse.move(x+100, y+100)
        await page.mouse.up()

        await expect(tempBox).toContainText('30')
}) 

test('iFrames', async ({ page }) => {
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Dialog').click()

    const frameLocator = page.frameLocator('[data-cy="esc-close-iframe"]')
    await frameLocator.getByRole('button', {name: 'Open Dialog with esc close'}).click()

    await expect(frameLocator.getByText('Dismiss Dialog')).toBeVisible()
})

test('drag and drop', async ({ page }) => {
    await page.getByText('Extra Components').click()
    await page.getByText('Drag & Drop').click()

    await page.getByText('Clean my room').dragTo(page.locator('#drop-list'))

    //
    await page.getByText('Get groceries').hover()
    await page.mouse.down()
    await page.locator('#drop-list').hover()
    await page.mouse.up()

})
