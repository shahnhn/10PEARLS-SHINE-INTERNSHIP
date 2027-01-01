# Assignment 5: Daraz.pk UI Automation Testing with Playwright

## Project Overview

This project automates selected user interactions on Daraz.pk using Playwright and JavaScript.

The objective is to test the product search, filtering, product listing, and product delivery information workflows.

## Technologies Used

- JavaScript
- Node.js
- Playwright
- Playwright Test
- Chromium
- Page Object Model (POM)

## Test Scenario

The automated test performs the following steps:

1. Navigate to Daraz.pk.
2. Search for Electronics.
3. Apply the Iqbal Electronics brand filter.
4. Apply a price range of PKR 500–5,000.
5. Count the displayed product cards.
6. Verify that at least one product is displayed.
7. Open the first product.
8. Inspect and verify the delivery information.

## Design Approach

The project follows the Page Object Model (POM).

- `HomePage.js` handles homepage navigation and product searches.
- `SearchResultsPage.js` handles filtering and product selection.
- `ProductPage.js` handles product details and delivery verification.
- `testData.js` centralizes reusable test inputs.
- `daraz.spec.js` contains the main automated test scenario.

## Installation

Install dependencies:

```bash
npm install
```

Install the Chromium browser:

```bash
npx playwright install chromium
```

## Running Tests

Run all configured tests:

```bash
npm test
```

Run Chromium tests:

```bash
npm run test:chromium
```

Open the HTML report:

```bash
npm run report
```

## Delivery Verification Note

During the observed test execution, the inspected products displayed Standard Delivery rather than Free Shipping.
The test records the actual delivery information instead of incorrectly reporting Free Shipping as available.

## Reporting

Playwright's HTML reporter is configured to generate a test execution report.
The report can be opened using:

```bash
npx playwright show-report
```
## Author

QA Automation Assignment – Playwright UI Testing
