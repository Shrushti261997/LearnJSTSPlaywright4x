let a =10;
class TestRunner{
    static totalTests = 0;
    static passCount = 0;

    constructor(name,passed){
        this.name=name;
        TestRunner.totalTests++;
        if(passed){
            TestRunner.passCount++;
        }
        console.log(a);
    }
    pramod_fn(){
        return this.name;
    }
    static summary(){
        return TestRunner.passCount + "/" + TestRunner.totalTests + " passed";
    }
}

let t1 = new TestRunner("Login", true);
t1.pramod_fn();
console.log(TestRunner.summary());

