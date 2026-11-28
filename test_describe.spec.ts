import test from "@playwright/test"

//grouping the login functionality using test describe
test.describe("test a login functionality",()=>{
    test.describe.configure({mode:"parallel"})

    test.only("Verify valid cred",async({page})=>{
        await page.goto("https://leaftaps.com/opentaps/control/main");
    
        await page.getByRole("textbox",{name:"Username"}).fill("Demosalesmanager");
    
        await page.getByRole("textbox",{name:"Password"}).fill("crmsfa");
    
       await  page.locator("//input[@class='decorativeSubmit']").click();
    })
    
    test.fail("Verify invalid cred",async({page})=>{
        await page.goto("https://leaftaps.com/opentaps/control/main");
    
        await page.getByRole("textbox",{name:"Username"}).fill("Demo");
    
        await page.getByRole("textbox",{name:"Password"}).fill("crmsfa");
    
       await  page.locator("//input[@class='decorativeSubmit']").click();
    })
    
    test.only("Verify empty cred",async({page})=>{
        await page.goto("https://leaftaps.com/opentaps/control/main");
    
        await page.getByRole("textbox",{name:"Username"}).fill("");
    
        await page.getByRole("textbox",{name:"Password"}).fill("");
    
       await  page.locator("//input[@class='decorativeSubmit']").click();
    })

})
