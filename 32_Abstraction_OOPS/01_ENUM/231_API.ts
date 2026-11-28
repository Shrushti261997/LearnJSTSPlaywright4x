enum HTTPMethod{
    Geto = "GET",
    Posto = "POST",
    puto = "PUTO",
    deleto = "DELETE"
}

function sendRequest(method: HTTPMethod, endpoints: string): void{
    console.log(method + " " + endpoints + " -> 200 OK");
    
}

sendRequest(HTTPMethod.Geto, "/api/users");
sendRequest(HTTPMethod.Posto, "api/users"),
sendRequest(HTTPMethod.deleto, "/api/users/1")