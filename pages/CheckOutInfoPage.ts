import {Page,Locator, expect} from '@playwright/test';
import { checkOutTestData } from '../test-data/checkOutInfoData';


export class CheckOutInfoPage{

    readonly page:Page;
    readonly checkOutPageTitle: Locator;
    readonly checkOutFirstNameInput : Locator;
    readonly checkOutLastnameInput : Locator;
    readonly checkOutZip_PostalCodeInput : Locator;
    readonly checkOutContinueButton : Locator;
    readonly checkOutFirstNameMandateError: Locator;
    constructor(page:Page){

        this.page = page;
        this.checkOutPageTitle = page.locator('[data-test="title"]');
        this.checkOutFirstNameInput = page.getByRole('textbox',{name:'First Name'});
        this.checkOutLastnameInput = page.getByRole('textbox',{name:"Last Name"});
        this.checkOutZip_PostalCodeInput = page.getByRole('textbox',{name:"Zip/Postal Code"});
        this.checkOutContinueButton = page.getByRole('button',{name:"Continue"});
        this.checkOutFirstNameMandateError = page.locator('[data-test="error"]');


    }

    async verifyCheckOutTitle(){
        await expect(this.checkOutPageTitle).toHaveText(checkOutTestData.Title);
    }

    async inputCheckOutDetails(firstname: string,lastname:string,zipPostalCode:string){

        await  this.checkOutFirstNameInput.fill(firstname);
        await this.checkOutLastnameInput.fill(lastname);
        await this.checkOutZip_PostalCodeInput.fill(zipPostalCode);
    }

    async clickContinue(){
        await this.checkOutContinueButton.click();
    }

    //Negative testcase
    async verifyfirstNameRequiredError(errorMessage:string){
        await this.checkOutContinueButton.click();
        await expect(this.checkOutFirstNameMandateError).toHaveText(errorMessage);
    }

}