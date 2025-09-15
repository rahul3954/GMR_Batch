
//use this keyword


let data = {
    name   : "gmrit",
    location  : 'rajam',
    id : 445 , 

    details  : function (){
        console.log(" im studying in ->"  ,this.name );
        console.log("College location is ->" , this.location)
    }
}

console.log(data);
data.details();
