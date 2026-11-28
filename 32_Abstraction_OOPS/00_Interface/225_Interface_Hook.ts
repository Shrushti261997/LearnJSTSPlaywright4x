interface TestHook{
    (testName: string):void;
}

let BeforeTestHook: TestHook = function (testName: string
): void {
        console.log("[Before]Setting up: "+ testName);
}

let afterEachHook: TestHook = function(testName:string) : void{
    console.log("[After] Tearing down: " + testName);
};

BeforeTestHook("LoginTest");