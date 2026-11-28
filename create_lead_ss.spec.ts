import {test,expect} from "@playwright/test"

test.use({storageState:"SSData/login_leaftaps.json"})

test("Verify storageState",async({page})=>{

    //After login using storage state create leads and details

    await page.goto("https://leaftaps.com/crmsfa/control/main?externalLoginKey=EL181897411446");

    await page.getByText("Leads",{exact: true}).click();

    await page.getByRole("link", { name: "Create Lead" }).click();

    await page.locator(`//input[@id="createLeadForm_companyName"]`).fill("TCW");


    await page.locator(`//input[@id="createLeadForm_firstName"]`).fill("Anitha");


    await page.locator(`//input[@id="createLeadForm_lastName"]`).fill("Ram");

    await page.locator("#createLeadForm_dataSourceId").selectOption(
        {index:5});
    
    await page.locator(`//input[@name="submitButton"]`).click();
    
     // Verify the lead details on the View Lead page
    await expect(page.locator("#viewLead_companyName_sp")).toContainText("TCW");
    await expect(page.locator("#viewLead_firstName_sp")).toHaveText("Anitha");
    await expect(page.locator("#viewLead_lastName_sp")).toHaveText("Ram");


})
