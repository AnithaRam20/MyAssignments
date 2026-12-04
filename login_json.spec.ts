//import test function from playwright test package
import test from "@playwright/test"


//import loginData json file
import loginData from "../../Data/loginData.json"


//login test data will loop 
for(let i=0;i<loginData.length;i++){

    //create aysnc test case to verify login functionality
    test(`Test Data using json :${loginData[i].username}`,async({page})=>{

    test.setTimeout(60000);
//using testdata using loginData json file 
//navigate to leaftap website
    await page.goto(loginData[i].url);

    //enter username in textbox
    await page.locator(`//label[contains(text(),"Username")]/following-sibling::input`).fill(loginData[i].username);

     //enter password in textbox
    await page.locator(`//label[contains(text(),"Password")]/following-sibling::input`).fill(loginData[i].password);

    //click login button
    await page.locator(`//input[@class="decorativeSubmit"]`).click();

    await page.waitForTimeout(5000);

})

}
