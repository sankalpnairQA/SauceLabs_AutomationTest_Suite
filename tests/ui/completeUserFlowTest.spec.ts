import { test } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import { CheckOutInfoPage } from '../../pages/CheckOutInfoPage';
import { CheckoutOverviewPage } from '../../pages/CheckOutOverviewPage';
import { CheckOutCompletePage } from '../../pages/CheckOutCompletePage';

import { usercreds } from '../../test-data/loginData';
import { productDetails } from '../../test-data/productData';
import { checkOutTestData } from '../../test-data/checkOutInfoData';
import { checkOutOverviewData } from '../../test-data/checkOutOverviewData';
import { checkOutCompleteData } from '../../test-data/checkOutCompleteData';

test('Verify complete user checkout flow', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkOutInfoPage = new CheckOutInfoPage(page);
    const checkOutOverviewPage = new CheckoutOverviewPage(page);
    const checkOutCompletePage = new CheckOutCompletePage(page);

    // Login
    await loginPage.navigateToTheUrl();

    await loginPage.performLogin(
        usercreds.positive.username,
        usercreds.positive.password
    );

    await productsPage.verifyProductPage();

    // Products Page
    await productsPage.addProductToCart(
        productDetails.productname
    );

    await productsPage.verifyCartCount(
        productDetails.cartIncreaseNumber
    );

    await productsPage.openCartPage();

    // Cart Page
    await cartPage.verifyCartPage();

    await cartPage.verifyProductInTheCart();

    await cartPage.clickOnCheckout();

    // Checkout Information
    await checkOutInfoPage.verifyCheckOutTitle();

    await checkOutInfoPage.inputCheckOutDetails(
        checkOutTestData.Firstname,
        checkOutTestData.Lastname,
        checkOutTestData.Zip_postal_Code
    );

    await checkOutInfoPage.clickContinue();

    // Checkout Overview
    await checkOutOverviewPage.verifyCheckoutOverviewPage();

    await checkOutOverviewPage.verifyProductName(
        productDetails.productname
    );

    await checkOutOverviewPage.verifyPaymentInformationLabel(
        checkOutOverviewData.paymentInformation
    );

    await checkOutOverviewPage.verifyShippingInformationLabel(
        checkOutOverviewData.shippingInformation
    );

    await checkOutOverviewPage.verifyItemTotalLabel(
        checkOutOverviewData.itemTotal
    );

    await checkOutOverviewPage.verifyTaxLabel(
        checkOutOverviewData.tax
    );

    await checkOutOverviewPage.verifyTotalLabel(
        checkOutOverviewData.total
    );

    await checkOutOverviewPage.clickFinish();

    // Checkout Complete
    await checkOutCompletePage.verifyCheckoutCompletePage();

    await checkOutCompletePage.verifySuccessHeader(checkOutCompleteData.successHeader);

    await checkOutCompletePage.verifySuccessMessage(checkOutCompleteData.successMessage);

});