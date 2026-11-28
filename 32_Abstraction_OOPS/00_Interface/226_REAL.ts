interface TestConfig{
    browser: string;
    headless: boolean;
    baseURL: string;
    timeout?: number;
    retries?: number;
}

let localConfig : TestConfig = {
    browser:"Chrome",
    headless:true,
    baseURL: "http://localhost:3000"
};

let ciConfig: TestConfig ={
    browser :"Firefox",
    headless: false,
    baseURL:"https://staging.app.com",
    retries: 3,
    timeout:10000
};

console.log("CI:", ciConfig.browser, "| tieout", ciConfig.timeout);
console.log("CI:", localConfig.browser, "| timeout", localConfig.timeout);