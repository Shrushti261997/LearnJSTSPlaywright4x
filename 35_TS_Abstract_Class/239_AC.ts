abstract class BaseTest{
    protected testName: string;

    constructor(testName: string){
        this.testName= testName;
        console.log("Constructor executed");
        
    }

    abstract setup():void;
    abstract execute():void;
    abstract teardown():void;
    abstract loan():void;

    loan1():void{
        console.log("Loan Given already!");
        
    }
}

class UITest extends BaseTest{
    setup():void{
        console.log(" setup: launch browser"); 
    }
     execute():void{
        console.log(" Execute : click buttons, fill forms"); 
    }

    teardown(): void {
        console.log("Teardown: close browser");
        
    }
    loan():void{
        console.log(" Give loan");
        
    }
}

let UITest1 = new UITest("LoginTest");
UITest1.execute();
