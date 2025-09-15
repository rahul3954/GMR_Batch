
//Old approach to pass multiple parameters 
function names(name1,name2, name3, name4, name5 ){
    console.log(name1 , name2, name3, name4 , name5);
}

names('hello', 'world', 34 , true , null, 12 , 45 , 78 );



//rest operator

//   ...  -> 


function data(...names){
    console.log(names);
}

data(23 , 34, 45, 'hello', true);


function elements (...values){
    return values;
}
// var result = elements(1,2,3,4,5,6);
// console.log(result);

 console.log(elements(1,2,3,4,5,6));




