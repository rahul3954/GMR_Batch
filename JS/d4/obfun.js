
var product = {

    name : 'nokia',
    id : 12,
    data1 : function () {
        console.log("I'm from anony fun()");
    },
    data2 : function myfunction(){
        console.log("im from Normal function")
    },
    data3 : function myfunction(a){
        console.log(a)
    }
};

console.log(product);
console.log(product.id);
product.data1();
product.data2();
product.data3("only one parameter");