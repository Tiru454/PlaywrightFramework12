import { Registration } from '../pom/Registration';
import { LoginPage } from '../pom/Login';
import { faker } from '@faker-js/faker';

export type User = {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export const defaultUser: User = {
    firstName: 'S',
    lastName: 'John',
    email: 'asdsad1212123@gmail.com',
    password: 'Jhon@123',
    confirmPassword: 'Jhon@123'
}


export async function registerIfNeeded(registrationpage: Registration, user: User = defaultUser){
    await registrationpage.OpenApplication();
    await registrationpage.FillRegisterform(user.firstName, user.lastName, user.email, user.password, user.confirmPassword);
    await registrationpage.Logout();
}



export async function registerAndLogin(registrationpage: Registration, loginpage: LoginPage, user = defaultUser){
    await registerIfNeeded(registrationpage, user);
    await login(loginpage, user);
}

export async function login(loginpage: LoginPage, user: User = defaultUser){
    await loginpage.Login(user.email, user.password);
}

export function generateRandomUser(seed?: number): User{
    if (seed !== undefined) faker.seed(seed);
    const firstName = faker.name.firstName();
    const lastName = faker.name.lastName();
    const email = faker.internet.email(firstName, lastName, 'example.com');

    // Make a password that satisfies common complexity: length + uppercase + number + symbol
    let password = faker.internet.password(8);
    if (!/[A-Z]/.test(password)) password += 'A';
    if (!/[0-9]/.test(password)) password += '1';
    if (!/[!@#$%^&*()]/.test(password)) password += '!';

    return { firstName, lastName, email, password, confirmPassword: password };
}
