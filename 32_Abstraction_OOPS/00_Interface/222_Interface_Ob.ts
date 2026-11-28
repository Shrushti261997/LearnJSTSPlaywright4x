interface BasePage{
    url:string;
    title:string;
}

interface LoginPAGE extends BasePage{
    usernameSelector: string;
    passwordSelector: string;
    loginButtonSelector: string;
}

interface FreeTrialPage extends BasePage{
    usernameSelector: string;
    submitButtonSelector: string;
} 

const loginPage: LoginPAGE ={
    url:"/login",
    title:"login",
    usernameSelector:"#username",
    passwordSelector:"#password",
    loginButtonSelector:"#login-btn"

}

let freeTrialPage : FreeTrialPage ={
    url:"/free-trial",
    title: "Free Trial Page",
    usernameSelector:"#freeTrialPage",
    submitButtonSelector:"#submit-btn"
}

console.log("URL:", loginPage.url);
console.log("Title:", loginPage.title);
console.log("Selector:", loginPage.loginButtonSelector );


console.log("URL:", freeTrialPage.url);
console.log("Title:", freeTrialPage.title);
console.log("Selector:", freeTrialPage.submitButtonSelector );
