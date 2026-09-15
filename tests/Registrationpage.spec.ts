import {test,expect} from '../Fixtures/Registration';
import { applyAuthHooks, currentUser } fro./base.specase';

applyAuthHooks({ register: true });

test("Filling the Registration form", async({registrationpage})=>{

    const user = currentUser!;

    await registrationpage.OpenApplication();
    await registrationpage.FillRegisterform(user.firstName, user.lastName, user.email, user.password, user.confirmPassword);
    const text= await registrationpage.GetPageTitle();
    console.log(text);
    expect(text).toBe("Demo Web Shop. Register");
    await registrationpage.Logout();
})