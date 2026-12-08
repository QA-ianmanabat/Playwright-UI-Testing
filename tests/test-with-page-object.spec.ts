import { test } from '@playwright/test'
import { NavigationPage } from '../page-objects/navigation-page'
import { FormLayoutsPage } from '../page-objects/form-layouts-page'
import { DatepickerPage } from '../page-objects/datepicker-page'
import { PageManager } from '../page-objects/page-manager'


test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/')
})

test('Navigate to the Form Layouts page', async ({ page }) => {
    const navigateTo = new NavigationPage(page)
    await navigateTo.formLayoutsPage()
    await navigateTo.datepickerPage()
    await navigateTo.toasterPage()
    await navigateTo.tooltipPage()
    await navigateTo.smartTablePage()
})

test('Parametrized page objects methods', async ({ page }) => {
    const pom = new PageManager(page)
    await pom.navigateTo.formLayoutsPage()
    await pom.formLayoutsPage.submitUsingTheGridForm('arte@gmail.com', 'Welcome', 'Option 2')
    await pom.formLayoutsPage.submitInLineForm('Artem Bondars', 'arte@gmail.com', false)
    await pom.navigateTo.datepickerPage()
    await pom.datepickerPage.selectCommonDateFromDatepickerFromToday(5)
    await pom.datepickerPage.selectDatePickerWithRangeFromToday(7, 20)
    await pom.navigateTo.smartTablePage()

})





