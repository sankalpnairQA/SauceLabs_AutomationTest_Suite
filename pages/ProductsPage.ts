import {Page, Locator, expect} from '@playwright/test';

export class ProductsPage{

    readonly page: Page;
    readonly productPageTitle : Locator;
    readonly addToCartButton : Locator;
    readonly cartIcon: Locator;


    constructor(page:Page){

        this.page= page;
        this.productPageTitle = page.locator('[data-test="title"]')
        this.addToCartButton = page.getByRole('button',{name:'Add to cart'});
        this.cartIcon = page.locator('[data-test="shopping-cart-link"]');

    }




    async verifyProductPage(){

        await expect(this.productPageTitle).toHaveText('Products');

    };

    async addProductToCart(productName: string){
        await this.page.locator('.inventory_item').filter({has:this.page.locator('.inventory_item_name',{hasText:productName})}).getByRole('button',{name:'Add to cart'}).click();

    };

    async  verifyCartCount(expectedCount: string){
        await expect(this.cartIcon).toHaveText(expectedCount);
    };


   async openCartPage(){
        await this.cartIcon.click();
    };



}