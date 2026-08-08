import {test,expect} from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { usercreds } from '../../test-data/loginData';
import { productDetails } from '../../test-data/productData';


    let productsPage: ProductsPage;

test.beforeEach(async ({page})=>{
    const loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    await loginPage.navigateToTheUrl();
    await loginPage.performLogin(usercreds.positive.username,usercreds.positive.password);
})


test('Verify the user is on the Products page',async ({page})=>{


    
    await productsPage.verifyProductPage();

});

test('verify if user is able to add product to the cart', async ({page})=>{

    

    await productsPage.addProductToCart(productDetails.productname);
    await productsPage.verifyCartCount(productDetails.cartIncreaseNumber);

});

test('verify the user is navigate to the cart page',async({page})=>{


    await productsPage.openCartPage();

});


