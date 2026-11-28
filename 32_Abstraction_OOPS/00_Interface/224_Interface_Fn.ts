interface Calculator {
    add(a:number, b:number):number;
    subtract(A:number, b:number): number;
}

const calc: Calculator ={
    add:(a,b)=>a+b,
    subtract:(a,b)=>a-b
}

console.log(calc.add(4,7));
console.log(calc.subtract(4,7));