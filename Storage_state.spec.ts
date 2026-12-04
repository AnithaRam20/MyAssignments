import test from "@playwright/test"


test("Storage state",async({page})=>{

//Logining into leaftaps and store the login details in jspn file
    await page.goto("https://leaftaps.com/opentaps/control/main");

    await page.getByRole("textbox",{name:"Username"}).fill("Demosalesmanager");

    await page.getByRole("textbox",{name:"Password"}).fill("crmsfa");

   await  page.locator("//input[@class='decorativeSubmit']").click();

   await page.getByText("CRM/SFA").click();

   await page.waitForTimeout(5000);

   await page.context().storageState({path: "SSData/login_leaftaps.json"});
});
