

var obj = {

    name: "raju",
    age: 12,
    course: "cse",
    pin: 111111,
    data : function(){
        console.log("function as a value");
    },
}
console.log(obj);

//DeStructuring the above object
var { name , age ,course , pin , data} = obj;

console.log("student name is -> ",  name);
console.log("student age is -> " , age);

data();