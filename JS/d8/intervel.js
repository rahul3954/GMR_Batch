


// console.log('started');

// setInterval(function(){
//     console.log('Executing for every 1 sec')
// }, 1000);

var count = 0;

var set = setInterval(function () {

    var date = new Date();
    console.log(date.toLocaleTimeString());

    ++count;   //2

    if (count == 10) {
        clearInterval(set);
    }

}, 2000);



