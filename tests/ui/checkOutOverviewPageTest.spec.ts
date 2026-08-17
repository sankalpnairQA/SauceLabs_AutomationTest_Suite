import { test } from '../../Fixtures/fixtures';
import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import { usercreds } from '../../test-data/loginData';
import { productDetails } from '../../test-data/productData';
import { CheckoutOverviewPage } from '../../pages/CheckOutOverviewPage';
import { CheckOutInfoPage } from '../../pages/CheckOutInfoPage';
import { checkOutTestData } from '../../test-data/checkOutInfoData';
import { checkOutOverviewData } from '../../test-data/checkOutOverviewData';



test.beforeEach(async ({loginPage,productsPage,cartPage,checkOutInfoPage}) => {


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

    await checkOutInfoPage.inputCheckOutDetails(checkOutTestData.Firstname,checkOutTestData.Lastname,checkOutTestData.Zip_postal_Code);

    await checkOutInfoPage.clickContinue();

});

test('Verify Checkout Overview page', async ({checkoutOverviewPage,page}) => {
  

    await checkoutOverviewPage.verifyCheckoutOverviewPage();

});
test('Verify Product Name', async ({checkoutOverviewPage,page}) => {
    checkoutOverviewPage = new CheckoutOverviewPage(page);
    await checkoutOverviewPage.verifyProductName(
        productDetails.productname
    );

});

test('Verify Payment Information Label', async ({checkoutOverviewPage,page}) => {
    checkoutOverviewPage = new CheckoutOverviewPage(page);
    await checkoutOverviewPage.verifyPaymentInformationLabel(checkOutOverviewData.paymentInformation);

});

test('Verify Shipping Information Label', async ({checkoutOverviewPage,page}) => {
    checkoutOverviewPage = new CheckoutOverviewPage(page);
    await checkoutOverviewPage.verifyShippingInformationLabel(
        checkOutOverviewData.shippingInformation
    );

});

test('Verify Item Total Label', async ({checkoutOverviewPage,page}) => {
    checkoutOverviewPage = new CheckoutOverviewPage(page);
    await checkoutOverviewPage.verifyItemTotalLabel(
        checkOutOverviewData.itemTotal
    );

});

test('Verify user is able to finish the order', async ({checkoutOverviewPage,page}) => {
    checkoutOverviewPage = new CheckoutOverviewPage(page);
    await checkoutOverviewPage.clickFinish();

});