//interface used in API testing.

interface APIResponse{
    statuscode: number;
    body?:string;
    headers?:object;
    responseTime:number;
}

const responseDataGet:APIResponse ={
    statuscode:200,
    responseTime:200
}

const responseDataPost: APIResponse ={
    statuscode:100,
    body:"{'name':'shrushti'}",
    responseTime:300,
    headers:{}
}