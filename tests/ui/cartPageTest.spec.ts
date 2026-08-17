import {expect} from '@playwright/test';
import {test} from '../../Fixtures/fixtures';

import { usercreds } from '../../test-data/loginData';

import { productDetails } from '../../test-data/productData';





test.beforeEach(async({loginPage,productsPage})=>{


    await loginPage.navigateToTheUrl();
    await loginPage.performLogin(usercreds.positive.username,usercreds.positive.password);
    await productsPage.addProductToCart(productDetails.productname);
    await productsPage.openCartPage();
    });

test('Verify the cart page', async({cartPage})=>{

    await cartPage.verifyCartPage();
    

});

test('verify the product on the cart page',async({cartPage})=>{

    await expect(cartPage.productNameInCart).toHaveText(productDetails.productname);


});

test('Verify user is able to checkout', async({cartPage})=>{

    await cartPage.clickOnCheckout();


});