interface Executable{
    name: string;
    run(): void;
    getStatus():string;
}

class TestCase implements Executable{
    name:string;
    constructor(name:string){
        this.name = name;
    }

    run():void{
        console.log("[Run] " + this.name);
        
    }
    getStatus(): string {
        return "PASS";
    }

   
}

let test1 = new TestCase("Login test");

test1.run();

console.log(test1.getStatus());