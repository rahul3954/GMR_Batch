
// print only odd number from 1 to 10 ;

for(var i = 0 ; i <= 10;  i++){

    if(i%2 == 0){
        continue;        // skip the even numbers
    }

    console.log(i);
}