import {expect} from '@playwright/test';
import {test} from '../../Fixtures/fixtures';
import { usercreds } from '../../test-data/loginData';
import { LoginErrorMessage } from '../../test-data/loginData';



test('Verify if the user is able to successfully login',async ({loginPage,page})=>{

    await loginPage.navigateToTheUrl();
    await loginPage.verifyLoginPage();
    await loginPage.performLogin(usercreds.positive.username,usercreds.positive.password);


    await expect(page).toHaveURL(/inventory/);

});

test('Verify if the user is displayed an errror message if using invalid credentials', async ({loginPage})=>{

    await loginPage.navigateToTheUrl();
    await loginPage.verifyLoginPage();
    await loginPage.performLogin(usercreds.negative.username,usercreds.negative.password);

    await loginPage.verifyLoginErrorMessage(LoginErrorMessage.Invalid_Credentials_message);
    



});