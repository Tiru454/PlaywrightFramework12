import {test,expect} from '../Fixtures/Registration';
import { login } from './base.spec';

test("Add to Kart", async({loginpage})=>{
    await loginpage.open();
    const username = process.env.DEMO_USERNAME;
    const password = process.env.DEMO_PASSWORD;
    if (!username || !password) {
        throw new Error("Set DEMO_USERNAME and DEMO_PASSWORD before running this test.");
    }
    await loginpage.Login(username, password);
    await loginpage.page.waitForLoadState('networkidle');
    await loginpage.page.waitForTimeout(2000);
    const computerlink= await loginpage.page.getByRole('link', { name: 'Computers' }).nth(6);
    if(await computerlink.isVisible() && await computerlink.isEnabled()){
        await computerlink.click();
    }else{
        console.log("Computer link is not enabled");
    }

    await loginpage.page.getByRole('link', { name: 'Computers' }).first().hover();
    await loginpage.page.getByRole('link', { name: 'Desktops' }).click();
    //await expect(loginpage.page).toHaveURL("https://demowebshop.tricentis.com/computers");
    const itembox = await loginpage.page.locator('div[class="item-box"]');
    console.log(await itembox.count());

    const title=await loginpage.page.locator('h2[class="product-title"]').allTextContents();
    console.log(title);
    const titletext= await title.map((text)=>text.trim());
    const price=await loginpage.page.locator('span[class="price actual-price"]').allTextContents();
    console.log(price);

    for(let i=0;i<await itembox.count();i++){
        console.log(`Product: ${titletext[i]} Price: ${price[i]}`);
        if(price[i] === "1200.00"){
            console.log(`Found product: ${titletext[i]} with price: ${price[i]}`);
            await loginpage.page.locator('input[value="Add to cart"]').nth(i).click();
            await loginpage.page.waitForTimeout(2000);
            expect(await loginpage.page.locator('current-item').textContent()).toBe('Build your own cheap computer');

        }
    }
    

    

});