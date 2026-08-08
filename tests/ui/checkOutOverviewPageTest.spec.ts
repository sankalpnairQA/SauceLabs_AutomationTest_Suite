import { test } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import { usercreds } from '../../test-data/loginData';
import { productDetails } from '../../test-data/productData';
import { CheckoutOverviewPage } from '../../pages/CheckOutOverviewPage';
import { CheckOutInfoPage } from '../../pages/CheckOutInfoPage';
import { checkOutTestData } from '../../test-data/checkOutInfoData';
import { checkOutOverviewData } from '../../test-data/checkOutOverviewData';



let checkOutOverviewPage: CheckoutOverviewPage;

test.beforeEach(async ({page}) => {

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutInformationPage = new CheckOutInfoPage(page);

    

    await loginPage.navigateToTheUrl();

    await loginPage.performLogin(
        usercreds.positive.username,
        usercreds.positive.password
    );

    await productsPage.addProductToCart(
        productDetails.productname
    );

    await productsPage.openCartPage();

    await cartPage.clickOnCheckout();

    await checkoutInformationPage.inputCheckOutDetails(checkOutTestData.Firstname,checkOutTestData.Lastname,checkOutTestData.Zip_postal_Code);

    await checkoutInformationPage.clickContinue();

});

test('Verify Checkout Overview page', async ({page}) => {
    checkOutOverviewPage = new CheckoutOverviewPage(page);

    await checkOutOverviewPage.verifyCheckoutOverviewPage();

});
test('Verify Product Name', async ({page}) => {
    checkOutOverviewPage = new CheckoutOverviewPage(page);
    await checkOutOverviewPage.verifyProductName(
        productDetails.productname
    );

});

test('Verify Payment Information Label', async ({page}) => {
    checkOutOverviewPage = new CheckoutOverviewPage(page);
    await checkOutOverviewPage.verifyPaymentInformationLabel(checkOutOverviewData.paymentInformation);

});

test('Verify Shipping Information Label', async ({page}) => {
    checkOutOverviewPage = new CheckoutOverviewPage(page);
    await checkOutOverviewPage.verifyShippingInformationLabel(
        checkOutOverviewData.shippingInformation
    );

});

test('Verify Item Total Label', async ({page}) => {
    checkOutOverviewPage = new CheckoutOverviewPage(page);
    await checkOutOverviewPage.verifyItemTotalLabel(
        checkOutOverviewData.itemTotal
    );

});

test('Verify user is able to finish the order', async ({page}) => {
    checkOutOverviewPage = new CheckoutOverviewPage(page);
    await checkOutOverviewPage.clickFinish();

});