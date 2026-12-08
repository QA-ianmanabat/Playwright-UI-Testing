import { Page,expect } from '@playwright/test'
import { step } from "../helpers/test-step-decorator"
import { HelperBase } from './helper-base'

export class DatepickerPage extends HelperBase {

    constructor(page: Page) {
        super(page)
    }
        @step
        async selectCommonDateFromDatepickerFromToday(daysFromToday: number) {
        const calendarInputField = this.page.getByPlaceholder('Form Picker')
        await calendarInputField.click()
        const expectedDate = await this.selectDateInTheCalendar(daysFromToday)
        await expect(calendarInputField).toHaveValue(expectedDate)
        await this.getToastrMessage()
    }
    @step
    async selectDatePickerWithRangeFromToday(daysFromTodayStart: number, daysFromTodayEnd: number) {
        const calendarInputField = this.page.getByPlaceholder('Range Picker')
        await calendarInputField.click()
        const expectedDayStart = await this.selectDateInTheCalendar(daysFromTodayStart)
        const expectedDayEnd = await this.selectDateInTheCalendar(daysFromTodayEnd)
        const expectedRangeDate = `${expectedDayStart} - ${expectedDayEnd}`
        await expect(calendarInputField).toHaveValue(expectedRangeDate)

    }

    private async selectDateInTheCalendar(daysFromToday: number){

        const date = new Date();
        date.setDate(date.getDate() + daysFromToday)
        const expectedDay = date.getDate().toString()
        const expectedMonth = date.toLocaleString('En-US', {month: 'short'})
        const expectedMonthLong = date.toLocaleString('En-US', {month: 'long'})
        const expectedYear = date.getFullYear()
        const expectedDate = `${expectedMonth} ${expectedDay}, ${expectedYear}`

        let currentMonthAndYear = await this.page.locator('nb-calendar-view-mode').textContent()
        const expectedMonthAndYear = `${expectedMonthLong} ${expectedYear}`

        while(!currentMonthAndYear?.includes(expectedMonthAndYear)){
            await this.page.locator('.next-month').click()
            currentMonthAndYear = await this.page.locator('nb-calendar-view-mode').textContent()

        }
        //date assertion
        await this.page.locator('.day-cell:not(.bounding-month)').getByText(expectedDay, { exact: true }).click()
        return expectedDate
    }
}