import { Page } from '@playwright/test'
import { step } from "../helpers/test-step-decorator"
import { HelperBase } from './helper-base'

export class FormLayoutsPage extends HelperBase {
    
    constructor(page: Page) {
        super(page)
    }
@step
    async submitUsingTheGridForm(email: string, password: string, optionText: string) {
        const usingTheGridForm = this.page.locator('nb-card', { hasText: 'Using the Grid' })
        await usingTheGridForm.getByRole('textbox', { name: 'Email' }).fill(email)
        await usingTheGridForm.getByRole('textbox', { name: 'Password' }).fill(password)
        await usingTheGridForm.getByLabel(optionText).check({ force: true })
        await usingTheGridForm.getByRole('button', { name: 'Sign in' }).click()
    }

    /**
     * This method submits the Inline form with the provided parameters.
     * @param fullName - The full name to be filled in the form.
     * @param email - The email address to be filled in the form.
     * @param rememberMeCheckbox - A boolean indicating whether to check the "Remember me" checkbox.
     * @returns A promise that resolves when the form submission is complete.
     */

    @step
    async submitInLineForm(fullName: string, email: string, rememberMeCheckbox: boolean){
        const inLineForm = this.page.locator('nb-card', { hasText: "Inline form" })
        await inLineForm.getByRole('textbox', { name: 'Jane Doe' }).fill(fullName)
        await inLineForm.getByRole('textbox', { name: 'Email' }).fill(email)
        if (rememberMeCheckbox) {
            await inLineForm.getByLabel('Remember me').check({ force: true })
        }
        await inLineForm.getByRole('button', { name: 'Submit' }).click()

    }
}
    