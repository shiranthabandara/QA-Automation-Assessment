import { Page,Locator,expect } from "@playwright/test";

export class ProductPage {
    readonly page: Page;
    readonly ele_header: Locator;
    readonly searchBox: Locator;
    readonly btn_search : Locator;
    readonly ele_firstProduct: Locator;
    readonly ele_searchResults: Locator;
    readonly txt_ProductTitle: Locator;
    readonly img_mainProduct: Locator;
    readonly txt_mainProductTitle: Locator;
    readonly ele_relatedProducts: Locator;
    readonly ele_relatedProductArea: Locator;
    readonly ele_firstRelatedProduct: Locator;
    readonly txt_firstRelatedProductTitle: Locator;


    constructor(page: Page) {
        this.page = page;
        this.ele_header = page.locator('header#gh');
        this.searchBox = page.locator('input#gh-ac');
        this.btn_search = page.locator('#gh-search-btn');
        this.ele_firstProduct = page.getByRole('link', { name: /Opens in a new window or tab/i }).first();
        this.ele_searchResults = page.getByRole('link', { name: /Opens in a new window or tab/i }).first();
        this.txt_ProductTitle = page.getByRole('link', { name: /Opens in a new window or tab/i }).first().getByRole('heading', { level: 3 });
        this.img_mainProduct = page.locator('.ux-image-carousel, [data-testid="ux-image-carousel"], .ux-image-carousel-item img, .vim img, #mainImgHldr img').first();
        this.txt_mainProductTitle = page.locator('h1.x-item-title__mainTitle span, .x-item-title__mainTitle span, .x-item-title span, h1 span').first();
        this.ele_relatedProductArea = page.getByRole('heading', { name: 'Similar items', level: 2 });
        this.ele_relatedProducts = page.locator('h3').filter({ hasText: /wallet|leather|RFID/i });
        this.ele_firstRelatedProduct = page.getByRole('heading', { name: 'Similar items', level: 2 }).locator('xpath=following::a[contains(@href,"/itm/")]').first();
        this.txt_firstRelatedProductTitle = page.getByRole('heading', { name: 'Similar items', level: 2 }).locator('xpath=following::h3').first();
        

    }
    //Navigate to the ebay home page
    async goto(url?: string) {
        await this.page.goto(url || 'https://www.ebay.com/');
    }

    //Search for a product
    async searchProduct(searchTerm: string){
        await this.searchBox.fill(searchTerm);
        await this.btn_search.click();
        await this.page.waitForLoadState('load');
        await this.ele_searchResults.waitFor({ state: 'visible', timeout: 30000 });
    }

    //Click on the first product in the search results
    async clickOnFirstProduct(){
        await this.txt_ProductTitle.waitFor({ state: 'visible', timeout: 30000 });
        let productTitle = (await this.txt_ProductTitle.innerText()).trim(); //Get the first product title
        productTitle = productTitle.replace(/Opens in a new window or tab/i, '').trim(); //Remove suffix
        console.log('Product Title: ', productTitle);
        
        //Remove target="_blank" to prevent new tab, then click
        await this.ele_firstProduct.evaluate((el) => el.removeAttribute('target'));
        await this.ele_firstProduct.click();
        await this.page.waitForLoadState('load');
        return productTitle; //Return the product title for verification
    }

    //Verify that the main product title contains the product title
    async verifyClickedMainProduct(productTitle: string){
        const mainProductTitle = (await this.txt_mainProductTitle.innerText()).trim();//Get the main product title
        console.log('Main Product Title: ', mainProductTitle);
        expect(mainProductTitle).toContain(productTitle); //Verify that the main product title contains the product title
    }

    //Get the number of related products
    async getRelatedProductsCount(){
        await this.ele_relatedProductArea.scrollIntoViewIfNeeded();//Scroll to the related products section
        await this.page.waitForTimeout(1000); //Wait for lazy-loaded content
        const relatedProductsCount = await this.ele_relatedProducts.count();//Get the count of related products
        console.log('Related Products Count: ', relatedProductsCount);
        return relatedProductsCount;
    }

    //Scroll to the related products section
    async scrollToRelatedProducts(){
        await this.ele_relatedProductArea.scrollIntoViewIfNeeded();
        await this.page.waitForTimeout(1000); 
    }

    //Click on the first related product
    async clickOnFirstRelatedProduct(){
        await this.scrollToRelatedProducts(); //Ensure related products are visible
        await this.txt_firstRelatedProductTitle.waitFor({ state: 'visible', timeout: 15000 });
        const firstRelatedProductTitle = (await this.txt_firstRelatedProductTitle.innerText()).trim();  //Get the first related product title
        console.log('First Related Product Title: ', firstRelatedProductTitle);
        
        //Remove target="_blank" to prevent new tab
        await this.ele_firstRelatedProduct.evaluate((el) => el.removeAttribute('target'));
        await this.ele_firstRelatedProduct.click();
        await this.page.waitForLoadState('load');
        return firstRelatedProductTitle; //Return the first related product title for verification  
    }

    //Verify that the related product title contains the product title
    async verifyClickedRelatedProduct(productTitle: string){
        const relatedProductTitle = (await this.txt_mainProductTitle.innerText()).trim();
        console.log('Related Product Title: ', relatedProductTitle);
        expect(relatedProductTitle).toContain(productTitle); //Verify that the related product title contains the product title
    }

    //Verify that the related products section is visible
    async verifyRelatedProductsSectionVisible(){
        try{
            await this.scrollToRelatedProducts();
            return await this.ele_relatedProductArea.isVisible();
        }catch{
            return false;
        }
    }

}