class Student{
    static collegeName = "Pw At batch";
    static mentorName = "PramodDutta";

    constructor(name,score){
        this.name = name;
        this.score = score;
        console.log("Constructor is called");
    }

    static display(){
        console.log(this.name + " are part of the ", Student.collegeName + this.score );
    }

    nsf(){
        console.log(this.name);
        }
}

let shrushti = new Student("shrushti", 90);

console.log(Student.collegeName);
console.log(Student.mentorName);
console.log(shrushti.name);
console.log(shrushti.score);
