

function Student(name , age){    
    this.name = name;
    this.age = age;
}

var a  = new Student("krish" , 14);
var b  = new Student("manoj" , 24);
var c  = new Student(true  , 14.4);
var d  = new Student(false , 3n);
var e  = new Student(7845 , 14);
var f  = new Student("manoj" , 24);
 

console.log(a);
console.log(b);
console.log(c);
console.log(d);
console.log(e);
console.log(f);

