import {test as base} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import {ProductsPage} from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckOutInfoPage } from '../pages/CheckOutInfoPage';
import {CheckoutOverviewPage} from '../pages/CheckOutOverviewPage'
import { CheckOutCompletePage } from '../pages/CheckOutCompletePage';

type MyFixtures ={
    loginPage : LoginPage;
    productsPage: ProductsPage;
    cartPage:CartPage;
    checkOutInfoPage: CheckOutInfoPage;
    checkoutOverviewPage: CheckoutOverviewPage;
    checkOutCompletePage: CheckOutCompletePage;
};


export const test = base.extend<MyFixtures>({
    loginPage : async ({page},use)=>{

        const loginPage = new LoginPage(page);
        
        await use(loginPage);
    },
    productsPage: async ({page},use)=>{
        const productsPage = new ProductsPage(page);

        await use(productsPage);
    },
    cartPage : async ({page},use) => {
        const cartPage = new CartPage(page);
        await use(cartPage);
    },
    checkOutInfoPage : async({page},use)=>{
        const checkOutInfoPage = new CheckOutInfoPage(page);
        await use(checkOutInfoPage);
    },
    checkoutOverviewPage: async({page},use)=>{
        const checkoutOverviewPage = new CheckoutOverviewPage(page);
        await use (checkoutOverviewPage);
    },

    checkOutCompletePage: async({page},use)=>{
        const checkOutCompletePage = new CheckOutCompletePage(page)
        await use(checkOutCompletePage);  
    }

});
