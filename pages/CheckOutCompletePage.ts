import { Page, Locator, expect } from '@playwright/test';

export class CheckOutCompletePage {

    readonly page: Page;
    readonly checkoutCompleteTitle: Locator;
    readonly successHeader: Locator;
    readonly successMessage: Locator;
    readonly backHomeButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.checkoutCompleteTitle = page.locator('[data-test="title"]');

        this.successHeader = page.locator('[data-test="complete-header"]');

        this.successMessage = page.locator('[data-test="complete-text"]');

        this.backHomeButton = page.locator('[data-test="back-to-products"]');

    }

    async verifyCheckoutCompletePage() {

        await expect(this.page).toHaveURL(/checkout-complete/);

        await expect(this.checkoutCompleteTitle)
            .toHaveText('Checkout: Complete!');

    }

    async verifySuccessHeader(expectedHeader: string) {

        await expect(this.successHeader)
            .toHaveText(expectedHeader);

    }

    async verifySuccessMessage(expectedMessage: string) {

        await expect(this.successMessage)
            .toHaveText(expectedMessage);

    }

    async clickBackHome() {

        await this.backHomeButton.click();

    }

}