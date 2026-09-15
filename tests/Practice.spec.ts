import {test,expect} from'@playwright/test';

test("testing all the locators", async({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com");

    await page.getByPlaceholder("Username").fill("Admin");
    await page.getByPlaceholder("Password").fill("admin123");
    await page.locator('button[type="submit"]').click();

    await page.getByText("Admin").click();
    expect(await page.locator('h5.oxd-table-filter-title')).
    toHaveText("System Users");

    /*const username= await page.getByPlaceholder("Username").first();
    if(await username.isEnabled() && await username.isEditable()){
        await username.fill("john");


    }else{
        console.log("this is not ediatable");
    }*/
// await page.locator('div[role="listbox"]').click();
//         const option = await page.locator('div[role="option"]');
//         console.log(await option.count());

//         const texts= option.allTextContents();
//         console.log(await texts);
//         for(let i=0;i<await option.count();i++){
//             console.log(`Option ${i+1}: ${await option.nth(i).textContent()}`);
//             if(await option.nth(i).textContent() === "Enabled"){
//                 console.log(`Found option: ${await option.nth(i).textContent()}`);
//                 await option.nth(i).click();
//                 break;
//                 await page.waitForTimeout(2000);
//             }
//         }

await page.waitForTimeout(3000);
await page.getByRole('row',{name:'Jobin Sam'}).locator('i.bi-trash').click();
await page.waitForTimeout(3000);



    })