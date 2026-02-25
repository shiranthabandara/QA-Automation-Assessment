import { test,expect } from '@playwright/test';
import { ProductPage } from '../pages/PG_MainProduct';
import { TestData } from '../utils/testData';

test.describe('TC Suite - Main Product Page', () => {
    let productPage: ProductPage;
    let productTitle: string;

    test.beforeEach(async ({ page }) => {
        productPage = new ProductPage(page);
        await productPage.goto();
        await expect(productPage.ele_header).toBeVisible();
        await productPage.searchProduct(TestData.searchKeywords.wallet);
        await expect(productPage.ele_searchResults).toBeVisible();
        productTitle = await productPage.clickOnFirstProduct();
    });

    //Verify that the main product visible in the product page
    test('TC_001 - Verify the main product visible in the product page', async () => {
        await expect(productPage.img_mainProduct).toBeVisible();
        await productPage.verifyClickedMainProduct(productTitle);
    });

    //Verify that a maximum of 6 related products are displayed
    test('TC_002 - Verify that a maximum of 6 related products are displayed', async () => {
        const relatedProductsCount = await productPage.getRelatedProductsCount();
        expect(relatedProductsCount).toBeLessThanOrEqual(TestData.relatedProductLimits.maxProductLimit);
        expect(relatedProductsCount).toBeGreaterThanOrEqual(TestData.relatedProductLimits.minProductLimit);
    });

    //Verify that clicking a related product navigates to the correct product detail page
    test('TC_009 - Verify that clicking a related product navigates to the correct product detail page', async () => {
        const firstRelatedProductTitle = await productPage.clickOnFirstRelatedProduct();    
        await productPage.verifyClickedRelatedProduct(firstRelatedProductTitle);
    });

    //Verify that the related products section loads within an acceptable time
    test('TC-011 - Verify that the related products section loads within an acceptable time',async() => {
        const startTime = Date.now();
        await productPage.scrollToRelatedProducts();
        const isVisible = await productPage.verifyRelatedProductsSectionVisible();
        const endTime = Date.now() - startTime;
        console.log('Related Products Section Load Time: ', endTime);
        expect(endTime).toBeLessThan(TestData.timeLimits.relatedProductsSectionLoadTime); //Check related product load time less than 3 seconds
    })
});
