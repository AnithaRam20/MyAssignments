import test from "@playwright/test"

//Only this test case will be executed
test.only("Verify valid cred",async({page})=>{
//Navigate to leafttaps website and login 
    await page.goto("https://leaftaps.com/opentaps/control/main");

    await page.getByRole("textbox",{name:"Username"}).fill("Demosalesmanager");

    await page.getByRole("textbox",{name:"Password"}).fill("crmsfa");

   await  page.locator("//input[@class='decorativeSubmit']").click();
})

//This test case will be skipped
test.fail("Verify invalid cred",async({page})=>{
    await page.goto("https://leaftaps.com/opentaps/control/main");

    await page.getByRole("textbox",{name:"Username"}).fill("Demo");

    await page.getByRole("textbox",{name:"Password"}).fill("crmsfa");

   await  page.locator("//input[@class='decorativeSubmit']").click();
})
//This test case will be skipped
test.skip("Verify empty cred",async({page})=>{
    await page.goto("https://leaftaps.com/opentaps/control/main");

    await page.getByRole("textbox",{name:"Username"}).fill("");

    await page.getByRole("textbox",{name:"Password"}).fill("");

   await  page.locator("//input[@class='decorativeSubmit']").click();
})
