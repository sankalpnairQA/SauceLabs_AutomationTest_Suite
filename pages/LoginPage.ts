    import {Page, Locator, expect} from '@playwright/test';

    export class LoginPage{

        readonly userName : Locator;
        readonly password: Locator;
        readonly loginButton: Locator;
        readonly loginErrorMessage: Locator;
        readonly page: Page;



        constructor(page: Page){
            this.page = page;
            this.userName = page.getByRole('textbox',{name:'Username'});
            this.password = page.getByRole('textbox',{name:'Password'});
            this.loginButton= page.getByRole('button',{name:'Login'});
            this.loginErrorMessage = page.locator('[data-test="error"]');
            
        };


        async navigateToTheUrl(){

            await this.page.goto('/');
        };

        async performLogin(username:string, password:string){
            await this.userName.fill(username);
            await this.userName.screenshot({
                path:'screenshots/userNameField.png'
            })
            await this.password.fill(password);

            const fileName = `screenshots/Login-${Date.now()}.png`;
            await this.page.screenshot({
                path: fileName
            })

            await this.loginButton.click();
        };

        async verifyLoginPage(){
            await expect(this.page).toHaveURL('/');
            await expect(this.userName).toBeVisible();
            await expect(this.password).toBeVisible();
            await expect(this.loginButton).toBeVisible();
        }
        // Negative test case
        async verifyLoginErrorMessage(expectedMessage: string){
                await expect(this.loginErrorMessage).toContainText(expectedMessage);


        }

    }

