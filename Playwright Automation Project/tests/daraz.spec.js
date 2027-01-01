import { test, expect } from '@playwright/test';

import { HomePage } from '../pages/HomePage.js';
import { SearchResultsPage } from '../pages/SearchResultsPage.js';
import { ProductPage } from '../pages/ProductPage.js';

import { darazTestData } from '../utils/testData.js';

test('TC01 - Search, filter and verify Daraz product', async ({ page }) => {

    const homePage = new HomePage(page);
    const searchResultsPage = new SearchResultsPage(page);
    const productPage = new ProductPage(page);

    // STEP 1: Navigate to Daraz
    await test.step('Navigate to Daraz homepage', async () => {
        await homePage.navigate();

        await expect(page).toHaveURL(/daraz\.pk/);
        await expect(homePage.searchBox).toBeVisible();
    });

    // STEP 2: Search for electronics
    await test.step('Search for electronics', async () => {
        await homePage.searchFor(darazTestData.searchTerm);

        await searchResultsPage.verifySearchResultsPage();

        await expect(homePage.searchBox).toHaveValue(
            darazTestData.searchTerm
        );
    });

    // STEP 3: Apply brand filter
    await test.step('Apply brand filter', async () => {
        await searchResultsPage.applyBrandFilter();
    });

    // STEP 4: Apply price filter
    await test.step('Apply price filter', async () => {
        await searchResultsPage.applyPriceFilter(
            darazTestData.minimumPrice,
            darazTestData.maximumPrice
        );
    });

    // STEP 5: Count product cards
    let productCount;

    await test.step('Verify product results are available', async () => {
        productCount = await searchResultsPage.getProductCount();

        console.log('PRODUCT COUNT:', productCount);

        expect(productCount).toBeGreaterThan(0);
    });

    // STEP 6: Open the first product
    await test.step('Open the first product', async () => {
        const productTitle =
            await searchResultsPage.getFirstProductTitle();

        console.log('SELECTED PRODUCT:', productTitle);

        expect(productTitle.length).toBeGreaterThan(0);

        await searchResultsPage.openFirstProduct();

        await productPage.verifyProductPage();
    });

    // STEP 7: Verify delivery information
    await test.step('Verify product delivery information', async () => {
        const shippingStatus =
            await productPage.verifyDeliveryOptions();

        console.log('SHIPPING STATUS:', shippingStatus);

        if (shippingStatus === 'Free Shipping') {
            console.log('Free Shipping is available for this product.');
        } else {
            console.log(
                'Free Shipping was not available. Standard Delivery was displayed.'
            );

            test.info().annotations.push({
                type: 'Observation',
                description:
                    'The selected product displayed Standard Delivery. Free Shipping was not observed.'
            });
        }
    });
});
