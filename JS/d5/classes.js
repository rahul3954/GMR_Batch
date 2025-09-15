

class Student {
    constructor(stdName, age) {
        this.stdName = stdName;
        this.age = age;
    }
    display() {
        console.log(this.stdName, this.age);
    }
}

var s = new Student("hello" , 25);
var s1 = new Student("ramesh" , 44);

s.display();
s1.display();