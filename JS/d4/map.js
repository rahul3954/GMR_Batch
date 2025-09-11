
var arr = [1,2,3,4,5,6,7,8,8,10];

//arr.forEach(e => console.log(e));


// ONLY ITERATING NOW
arr.map(function(e){
 console.log(e);
});

//NOW MODIFY THE ARRAY ELEMENTS
var res = arr.map(function (e){
  return e*10;
})

console.log(res);



