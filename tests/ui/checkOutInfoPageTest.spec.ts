import {expect} from '@playwright/test';
import {test} from '../../Fixtures/fixtures'
import { usercreds } from '../../test-data/loginData';
import { productDetails } from '../../test-data/productData';
import { CheckOutInfoPage } from '../../pages/CheckOutInfoPage';
import { checkOutPageTitle, checkOutTestData, firstNameRequiredErrorMessage } from '../../test-data/checkOutInfoData';




test.beforeEach(async ({loginPage,productsPage,cartPage})=>{


    await loginPage.navigateToTheUrl();
    await loginPage.performLogin(usercreds.positive.username,usercreds.positive.password);
    await productsPage.addProductToCart(productDetails.productname);
    await productsPage.openCartPage();
    await cartPage.clickOnCheckout();

});

test('verify checkout information page title', async({checkOutInfoPage,page})=>{

    checkOutInfoPage = new CheckOutInfoPage(page);
    await expect(checkOutInfoPage.checkOutPageTitle).toHaveText(checkOutPageTitle.PageTitle);
});

test('verify the user is displayed an error on proceeding without providing first name', async ({checkOutInfoPage,page})=>{

    checkOutInfoPage = new CheckOutInfoPage(page);
    await checkOutInfoPage.verifyfirstNameRequiredError(firstNameRequiredErrorMessage.errorMessage);
   
})


test('verify the user is able to enter the checkout page user information',async({checkOutInfoPage,page})=>{

    checkOutInfoPage = new CheckOutInfoPage(page);

    await checkOutInfoPage.inputCheckOutDetails(checkOutTestData.Firstname,checkOutTestData.Lastname,checkOutTestData.Zip_postal_Code);
})


