import { expect } from '@playwright/test';

export class HomePage {
    constructor(page) {
        this.page = page;

        this.searchBox = page.getByRole('searchbox', {
            name: 'Search in Daraz'
        });
    }

    async navigate() {
        await this.page.goto('/');
    }

    async searchFor(product) {
        await expect(this.searchBox).toBeVisible();

        await this.searchBox.fill(product);
        await this.searchBox.press('Enter');
    }
}
