import { expect } from '@playwright/test';

export class SearchResultsPage {
    constructor(page) {
        this.page = page;

        this.brandCheckbox = page.getByRole('checkbox', {
            name: 'Iqbal Electronics'
        });

        this.minPrice = page.getByRole('spinbutton', {
            name: 'Min'
        });

        this.maxPrice = page.getByRole('spinbutton', {
            name: 'Max'
        });

        this.applyPriceButton = page.locator(
            'button.ant-btn-primary.ant-btn-icon-only'
        );

        this.productCards = page.locator(
            '[data-qa-locator="product-item"]'
        );
    }

    async verifySearchResultsPage() {
        await expect(this.page).toHaveURL(/catalog/);
    }

    async applyBrandFilter() {
        await expect(this.brandCheckbox).toBeVisible();
        await this.brandCheckbox.check();
    }

    async applyPriceFilter(min, max) {
        await this.minPrice.fill(String(min));
        await this.maxPrice.fill(String(max));

        await expect(this.applyPriceButton).toBeVisible();
        await this.applyPriceButton.click();
    }

    async getProductCount() {
        await expect(this.productCards.first()).toBeVisible();

        return await this.productCards.count();
    }

    async getFirstProductTitle() {
        const firstCard = this.productCards.first();

        const cardText = await firstCard.innerText();

        return cardText.split('\n')[0].trim();
    }

    async openFirstProduct() {
        const firstProductLink = this.productCards
            .first()
            .locator('a[href*="/products/"]')
            .first();

        await expect(firstProductLink).toBeAttached();

        await firstProductLink.click();

        await this.page.waitForURL(/\/products\//);
    }
}