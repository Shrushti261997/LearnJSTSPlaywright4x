class APIClient{
    public baseURL: string;
    private apiKey:string;
    protected timeout: number;

    constructor(baseURL: string, apikey:string, timeout:number){
        this.apiKey=apikey;
        this.baseURL=baseURL;
        this.timeout=timeout;
    }

    private getAuthHeader(): string{
        return "Bearer "+ this.apiKey;
    }

    public sendRequest(path:String): void{
        console.log("GET "+ this.baseURL + path);
        console.log("Auth "+ this.getAuthHeader());

        console.log("timeout "+this.timeout + "ms");
        
    }
}

class UserAPIClient extends APIClient {
    getUsers(): void {
        console.log("Fetching users (timeout: "+ this.timeout + "ms )");
        console.log("URL :"+ this.baseURL + "/users");
        
    }
}

let client = new APIClient("https://api.staging.com","key_Secret_124",4000);
console.log("Base URL:"+ client.baseURL);
client.sendRequest("/health");
