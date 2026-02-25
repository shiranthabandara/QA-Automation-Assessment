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
        this.ele_header = page.locator('.gh-header__main');
        this.searchBox = page.locator('input#gh-ac');
        this.btn_search = page.locator('#gh-search-btn');
        this.ele_firstProduct = page.locator(`//div[@id='srp-river-results']//ul[contains(@class,'srp-results')]/li[1]`);
        this.ele_searchResults = page.locator(`#srp-river-results`);
        this.txt_ProductTitle = page.locator(`//div[@id='srp-river-results']//ul[contains(@class,'srp-results')]/li[1]//span[@class='su-styled-text primary default']`);
        this.img_mainProduct = page.locator('#PicturePanel')
        this.txt_mainProductTitle = page.locator('h1.x-item-title__mainTitle > span');
        this.ele_relatedProducts = page.locator('div._5lc9.gO7y.tHnn > div');
        this.ele_relatedProductArea = page.locator('div._5lc9.gO7y.tHnn');
        this.ele_firstRelatedProduct = page.locator('div._5lc9.gO7y.tHnn > div:nth-child(1)');
        this.txt_firstRelatedProductTitle = page.locator('div._5lc9.gO7y.tHnn > div:first-child h3');
        

    }
    //Navigate to the ebay home page
    async goto(url?: string) {
        await this.page.goto(url || 'https://www.ebay.com/');
    }

    //Search for a product
    async searchProduct(searchTerm: string){
        await this.searchBox.fill(searchTerm);
        await this.btn_search.click();
        await this.page.waitForLoadState('networkidle');
    }

    //Click on the first product in the search results
    async clickOnFirstProduct(){
        const productTitle = (await this.txt_ProductTitle.innerText()).trim(); //Get the first product title
        console.log('Product Title: ', productTitle);
        await this.ele_firstProduct.click();
        await this.page.waitForLoadState('networkidle');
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
        const firstRelatedProductTitle = (await this.txt_firstRelatedProductTitle.innerText()).trim();  //Get the first related product title
        console.log('First Related Product Title: ', firstRelatedProductTitle);
        await this.ele_firstRelatedProduct.click();
        await this.page.waitForLoadState('networkidle');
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