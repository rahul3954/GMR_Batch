
// function (resolve, reject) {

//     var isOrder = false;

//     if (isOrder) {
//         resolve('Food is going to deliver in a short time sir')
//     } else {
//         reject('Not Orderd Anything !!! Please place ur order sir')
//     }           
// }











var pomise = new Promise(function (resolve, reject) {

    var isOrder = false;

    if (isOrder) {
        resolve('Food is going to deliver in a short time sir')
    } else {
        reject('Not Orderd Anything !!! Please place ur order sir')
    }
});

// pomise.then().catch();

pomise
    .then(function (result1) {
        console.log(result1);
    })
    .catch(function (result2) {
        console.log(result2);
    });