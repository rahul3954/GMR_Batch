
// function f1(a, b) {

//     return a + b;   // 10+20 = 30
// }

// function f1(){              // Normal function
//     var a = 10;
//     console.log(a);
// }

// var a = f1();      // f1() = 10

// console.log(a);


function f2(a){            // a = f1(10,20)  = 30,
 console.log(a);    
 a();         // a = 30,
}

// f2({id:23, name:"ramesh"});

// f2(f1(10,20));



// var  b = function (){
//     var a  = 55;
//     console.log(a);
// }


f2( function (){
    var a  = 55;
    console.log(a);
} );

// f2(b);


