import { Locator, Page } from '@playwright/test';

export class LoginPage {

    page: Page;
    Email: Locator;
    Password: Locator;
    //addtokart:Locator;

    constructor(page: Page){
        this.page = page;
        this.Email = page.getByLabel("Email:");
        this.Password = page.getByLabel("Password:").first();
        //this.addtokart = page.getByRole('link', { name: 'Computers' }).nth(6);
    }

    async open(){
        await this.page.goto("https://demowebshop.tricentis.com/login");
    }

    async Login(mail: string, pwd: string){
        await this.open();
        await this.Email.fill(mail);
        await this.Password.fill(pwd);
        await this.page.getByRole('button', { name: 'Log in' }).click();
        await this.page.waitForLoadState('networkidle');
       // await this.page.addtokart.click();
    }

}
