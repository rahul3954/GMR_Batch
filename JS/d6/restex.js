// function elements (...values){
//     console.log( values.sort());
// }

// // elements(false , "zing", 45, true , 'chrome', 'mozilla', 12 , true ,  'edge' , 'A browser' , 78);


// elements('arrow' , 'aristocrat' , 'amitab' , 'apparao', 'anaconda');


// function elements (...values){
//     console.log( values.reverse());
// }

// elements(false , "zing", 45, true , 'chrome', 'mozilla', 12 , true ,  'edge' , 'A browser' , 78);


function sum (...numbs){
    console.log(numbs.reduce((a,b)=> a+b));
}

// a=1, b=2 -> 3 ; 

// a= 3 , b = 3 -> 6 ;

// a = 6 , b = 4 -> 10;

// a = 10, b = 5 -> 15;

sum(1,2,3,4,5,5,10);

