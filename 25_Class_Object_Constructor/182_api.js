class APIClient{
    constructor(baseURL){
        this.baseURL=baseURL;
    }

    shrushti(path){
        return this.baseURL + path;
    }
}

let staging = new APIClient("https://staging.api.com");
let prod = new APIClient("https://prod.api.com");
console.log(staging.shrushti("/users"));
console.log(prod.shrushti("/prod/users"));