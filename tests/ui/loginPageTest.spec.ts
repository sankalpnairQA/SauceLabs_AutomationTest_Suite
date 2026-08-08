import {test,expect} from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { usercreds } from '../../test-data/loginData';
import { LoginErrorMessage } from '../../test-data/loginData';



test('Verify if the user is able to successfully login',async ({page})=>{

    const loginPage = new LoginPage(page);

    await loginPage.navigateToTheUrl();
    await loginPage.verifyLoginPage();
    await loginPage.performLogin(usercreds.positive.username,usercreds.positive.password);


    await expect(page).toHaveURL(/inventory/);

});

test('Verify if the user is displayed an errror message if using invalid credentials', async ({page})=>{

    const loginPage = new LoginPage(page);

    await loginPage.navigateToTheUrl();
    await loginPage.verifyLoginPage();
    await loginPage.performLogin(usercreds.negative.username,usercreds.negative.password);

    await loginPage.verifyLoginErrorMessage(LoginErrorMessage.Invalid_Credentials_message);
    



});