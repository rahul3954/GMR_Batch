function changeText() {
    document.getElementById("name").innerText = "Welcome to the Java script";
}

function revert() {
    document.getElementById('name').innerHTML = "Front End Technologies";

    alert("Are you sure to revert back ?????");

}


document.write("document.WRITE,");

document.writeln("document.WRITELN");

//alert('alert');

// window.alert('new alert');

console.log('message from the java script');

console.log('2 nd message from the java script');

console.log('3 rd message from the java script');


function validate() {

    let name = document.getElementById('user').value;

    if (name === "") {
        alert('Please Enter the Name');
    } else {
        alert('Saved Succesfully.');
    }
}



