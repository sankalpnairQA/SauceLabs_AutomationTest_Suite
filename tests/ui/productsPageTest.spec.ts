import {test} from '../../Fixtures/fixtures';
import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { usercreds } from '../../test-data/loginData';
import { productDetails } from '../../test-data/productData';



test.beforeEach(async ({loginPage})=>{
    await loginPage.navigateToTheUrl();
    await loginPage.performLogin(usercreds.positive.username,usercreds.positive.password);
})


test('Verify the user is on the Products page',async ({productsPage,page})=>{

    await page.screenshot({
        path:'ProductsPage.png'
    })
    await page.screenshot({
        path: 'screenshots/FullProductsPageSS.png',
        fullPage:true
    })
    await productsPage.verifyProductPage();

});

test('verify if user is able to add product to the cart', async ({productsPage})=>{

    

    await productsPage.addProductToCart(productDetails.productname);
    await productsPage.verifyCartCount(productDetails.cartIncreaseNumber);

});

test('verify the user is navigate to the cart page',async({productsPage})=>{


    await productsPage.openCartPage();

});


