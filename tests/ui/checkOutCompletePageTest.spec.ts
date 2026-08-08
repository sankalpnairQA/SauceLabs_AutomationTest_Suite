import { test } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import { CheckOutInfoPage } from '../../pages/CheckOutInfoPage';
import { usercreds } from '../../test-data/loginData';
import { productDetails } from '../../test-data/productData';
import { CheckoutOverviewPage } from '../../pages/CheckOutOverviewPage';
import { CheckOutCompletePage } from '../../pages/CheckOutCompletePage';
import { checkOutTestData } from '../../test-data/checkOutInfoData';
import { checkOutCompleteData } from '../../test-data/checkOutCompleteData';


let checkOutCompletePage: CheckOutCompletePage;

test.beforeEach(async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkOutInfoPage = new CheckOutInfoPage(page);
    const checkOutOverviewPage = new CheckoutOverviewPage(page);


    await loginPage.navigateToTheUrl();

    await loginPage.performLogin(usercreds.positive.username,usercreds.positive.password);

    await productsPage.addProductToCart(productDetails.productname);

    await productsPage.openCartPage();

    await cartPage.clickOnCheckout();

    await checkOutInfoPage.inputCheckOutDetails(checkOutTestData.Firstname,checkOutTestData.Lastname,checkOutTestData.Zip_postal_Code);

    await checkOutInfoPage.clickContinue();

    await checkOutOverviewPage.clickFinish();

});

test('Verify Checkout Complete Page', async ({ page }) => {

    checkOutCompletePage = new CheckOutCompletePage(page);

    await checkOutCompletePage.verifyCheckoutCompletePage();

});

test('Verify Success Header', async ({ page }) => {

    checkOutCompletePage = new CheckOutCompletePage(page);

    await checkOutCompletePage.verifySuccessHeader(checkOutCompleteData.successHeader);

});

test('Verify Success Message', async ({ page }) => {

    checkOutCompletePage = new CheckOutCompletePage(page);

    await checkOutCompletePage.verifySuccessMessage(checkOutCompleteData.successMessage);

});
