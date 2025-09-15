

// function hi() {
//     console.log("something")
// }


//  var result = () => console.log("im from normal fn");
//  result();

// Noraml function
function checkName(name) {
    console.log(name);
}

//Arrow function
var res = name => console.log(name);
res(12);

//Normal function
function any(name) {
    return "hello world";
}

// Arrow function with return statement
var out = name => { return "hello world" };
console.log(out());



var v = a => console.log(a * a);
v(5);

var v2 = (a, b) => {
    if (a == b) {
        console.log("a & b are equal");
    } else {
        console.log("a & b are not equal");
    }
}
v2(10,19);


// function (){
//     console.log(12);
// }

var a = () => console.log("hi");
a();















