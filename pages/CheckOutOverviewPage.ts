import { Page, Locator, expect } from '@playwright/test';

export class CheckoutOverviewPage {

    readonly page: Page;
    readonly checkoutOverviewTitle: Locator;
    readonly productName: Locator;
    readonly paymentInformation: Locator;
    readonly shippingInformation: Locator;
    readonly itemTotal: Locator;
    readonly tax: Locator;
    readonly total: Locator;
    readonly finishButton: Locator;
    readonly cancelButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.checkoutOverviewTitle = page.locator('[data-test="title"]');
        this.productName = page.locator('.inventory_item_name');

        this.paymentInformation = page.locator('[data-test="payment-info-value"]');
        this.shippingInformation = page.locator('[data-test="shipping-info-value"]');

        this.itemTotal = page.locator('[data-test="subtotal-label"]');
        this.tax = page.locator('[data-test="tax-label"]');
        this.total = page.locator('[data-test="total-label"]');

        this.finishButton = page.locator('[data-test="finish"]');
        this.cancelButton = page.locator('[data-test="cancel"]');
    }

    async verifyCheckoutOverviewPage() {

        await expect(this.page).toHaveURL(/checkout-step-two/);
        await expect(this.checkoutOverviewTitle).toHaveText('Checkout: Overview');

    }

    async verifyProductName(expectedProduct: string) {

        await expect(this.productName).toHaveText(expectedProduct);

    }

    async verifyPaymentInformationLabel(expectedLabel: string) {

        await expect(this.paymentInformation).toContainText(expectedLabel);

    }

    async verifyShippingInformationLabel(expectedLabel: string) {

        await expect(this.shippingInformation).toContainText(expectedLabel);

    }

    async verifyItemTotalLabel(expectedLabel: string) {

        await expect(this.itemTotal).toContainText(expectedLabel);

    }

    async verifyTaxLabel(expectedLabel: string) {

        await expect(this.tax).toContainText(expectedLabel);

    }

    async verifyTotalLabel(expectedLabel: string) {

        await expect(this.total).toContainText(expectedLabel);

    }

    async clickFinish() {

        await this.finishButton.click();

    }

    async clickCancel() {

        await this.cancelButton.click();

    }

}