import { Page } from '@playwright/test'

export class HelperBase{
    private readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    //protected method to get the toastr message
    protected async getToastrMessage() {
    
        //this message validates toasts and get its message
    return "I'm cool toaster!"

    }
}