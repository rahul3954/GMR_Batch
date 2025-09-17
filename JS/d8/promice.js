

// function add(a, b) {


//     // logic


//     a = 'succesfull'

//     b = 'failed'

//     if (true) {
//         return a;
//     }
//     return b;

// }

                                 // success  , //reject
var promise = new Promise(function (resolve , reject) {

    
    if (true) {
        resolve('data is resolved');
    } else {
        reject('data is rejected');                  
    }

});

promise
    .then(function (message) {
        console.log('sucsess -> ', message);
    })
    .catch(function (error) {
        console.log('failed -> ', error);
    })



