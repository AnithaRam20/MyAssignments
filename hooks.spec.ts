import test from "@playwright/test"

//Before All test this test case will be executed only once
test.beforeAll(async()=>{
    console.log("Before All Test");
})

//Before each testcase this test case will be executed 
test.beforeEach(async()=>{
    console.log("Before each")
})

//this is test case will be executed once
test("Test1",async({page})=>{
    console.log("Test1")
})

//this is test case will be executed once
test("Test2",async({page})=>{
    console.log("Test2")
})

//After each testcase this test case will be executed 
test.afterEach(async()=>{
    console.log("after each")
})

//After All test this test case will be executed only once
test.afterAll(async()=>{
    console.log("after All Test");
})
