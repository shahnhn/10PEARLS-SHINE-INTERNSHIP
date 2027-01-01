import { expect } from '@playwright/test';

export class ProductPage {
    constructor(page) {
        this.page = page;

        this.deliveryOptions = page.getByText(
            'Delivery Options',
            { exact: true }
        );

        this.standardDelivery = page.getByText(
            'Standard Delivery',
            { exact: true }
        );

        this.freeShipping = page.getByText(
            /Free Shipping/i
        );
    }

    async verifyProductPage() {
        await expect(this.page).toHaveURL(/\/products\//);
        await expect(this.page).toHaveTitle(/Daraz\.pk/i);
    }

    async verifyDeliveryOptions() {
        await expect(this.deliveryOptions).toBeVisible();

        const bodyText = await this.page.locator('body').innerText();

        const hasFreeShipping = /\bFree Shipping\b/i.test(bodyText);
        const hasStandardDelivery = /\bStandard Delivery\b/i.test(bodyText);

        expect(
            hasFreeShipping || hasStandardDelivery,
            'Neither Free Shipping nor Standard Delivery was found.'
        ).toBeTruthy();

        return hasFreeShipping ? 'Free Shipping' : 'Standard Delivery';
    }
}