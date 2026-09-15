import {test as base} from '@playwright/test';
import { Registration } from '../pom/Registration'; 
import { LoginPage } from '../pom/Login';

type MyFixtures = {

    registrationpage : Registration;
    loginpage : LoginPage;

}

export const test = base.extend<MyFixtures>({

    registrationpage: async ({ page }, use) => {

        const registrationpage = new Registration(page);

        await use(registrationpage);
    },

    loginpage: async ({ page }, use) => {

        const loginpage = new LoginPage(page);

        await use(loginpage);
    }

});

export { expect } from '@playwright/test';