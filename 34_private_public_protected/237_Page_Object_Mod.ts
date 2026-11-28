class BasePage{
    protected baseURL: string;

    constructor(url:string){
        this.baseURL=url;
    }

    protected navigate(path: string):void{
        console.log("NAvigate to :"+ this.baseURL + path);
        
    }
}

class LoginPage extends BasePage{
    constructor(){
        super("https://app.staging.com");
    }
    login2(user:string):void{
        this.navigate("/login2");
        console.log("User " +user + " is typing ");
    }

    login(user: string):void{
        this.navigate("/login");
        console.log("Typing "+ user + " into #username");
        console.log("Clicking #login-btn");
        
        
    }
}

let page = new LoginPage();
page.login("admin");
page.login2("shrushti");