
var arr = [1, 2, 3, 4, 5, 6, 7, 8, 8, 10];

//ONLY ITERATING NOW
arr.filter(i=> console.log(i));

//PERFORMING SOME CONDITIONAL CHECK
var res = arr.filter(function(e){
 return e>7;
});
console.log(res);

