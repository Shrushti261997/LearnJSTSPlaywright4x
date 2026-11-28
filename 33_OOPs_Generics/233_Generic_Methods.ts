function getString1(name : string): string{
    return "S.U. desai";
}

console.log(getString1("Desai"));

function getFirstResult<T>(result:T[]):T{
    return result[0]!; // !=non null assertion operator
}

let firstNumber = getFirstResult<number>([200,400,500]);

let firstString = getFirstResult<string>(["Login","Signup","Cart"]);

let firstBoolean = getFirstResult<boolean>([true,false]);

console.log("First code:" , firstNumber);
console.log("First Test:", firstString);

console.log("First test:", firstBoolean);


