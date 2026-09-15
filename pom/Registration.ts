import {Locator, Page} from '@playwright/test'

export class Registration{

    page: Page;
    FirstName:Locator;
    LastName: Locator;
    Email:Locator;
    Password:Locator;
    ConfirmPwd: Locator;
    Registerbtn: Locator;
    LogoutBtn: Locator;

    constructor(page: Page){
        this.page= page;
        this.FirstName=  page.getByLabel("First name:");
        this.LastName= page.getByLabel("Last name:");
        this.Email=page.getByLabel("Email:");
        this.Password= page.getByLabel("Password:").first();
        this.ConfirmPwd= page.getByLabel("Confirm password:");
        this.Registerbtn= page.locator("#register-button");
        this.LogoutBtn= page.getByRole("link",{name:'Log out'});

    }
    async OpenApplication(){
        await this.page.goto("https://demowebshop.tricentis.com/register");
    }

    async FillRegisterform(fname: string, Lname:string, mail:string,pwd:string,Cpwd:string){
        await this.FirstName.fill(fname);
        await this.LastName.fill(Lname);
        await this.Email.fill(mail);
        await this.Password.fill(pwd);
        await this.ConfirmPwd.fill(Cpwd);
        await this.Registerbtn.click();

    }
    async GetPageTitle(){
         return await this.page.title();

    }
    async Logout(){
        await this.LogoutBtn.click();
    }
   
}