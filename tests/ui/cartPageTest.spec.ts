import {test,expect} from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { usercreds } from '../../test-data/loginData';
import { ProductsPage } from '../../pages/ProductsPage';
import { productDetails } from '../../test-data/productData';
import { CartPage } from '../../pages/CartPage';


let cartPage : CartPage;

test.beforeEach(async({page})=>{

    const loginPage = new LoginPage(page);
    const productPage = new ProductsPage(page);
    cartPage = new CartPage(page);

    await loginPage.navigateToTheUrl();
    await loginPage.performLogin(usercreds.positive.username,usercreds.positive.password);
    await productPage.addProductToCart(productDetails.productname);
    await productPage.openCartPage();
    })

test('Verify the cart page', async({page})=>{
    cartPage = new CartPage(page);
    await cartPage.verifyCartPage();
    

});

test('verify the product on the cart page',async({page})=>{
    cartPage = new CartPage(page);
    await expect(cartPage.productNameInCart).toHaveText(productDetails.productname);


});

test('Verify user is able to checkout', async({page})=>{
    cartPage = new CartPage(page);
    await cartPage.clickOnCheckout();


});