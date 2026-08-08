import {Page,Locator, expect} from '@playwright/test';
import { productDetails } from '../test-data/productData';


export class CartPage{

    readonly page:Page;
    readonly cartPageTitle: Locator;
    readonly productNameInCart : Locator;
    readonly checkOutButton : Locator;

    constructor(page:Page){

        this.page = page;
        this.cartPageTitle = page.locator('[data-test="title"]');
        this.productNameInCart=page.locator('[data-test="inventory-item-name"]');
        this.checkOutButton = page.getByRole('button',{name:'Checkout'});

    }

    async verifyCartPage(){
        await expect(this.cartPageTitle).toHaveText('Your Cart');

    }

    async verifyProductInTheCart(){

        await expect(this.productNameInCart).toHaveText(productDetails.productname);
    }


    async clickOnCheckout(){
        await this.checkOutButton.click();
    }


}

