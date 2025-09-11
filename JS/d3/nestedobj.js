
var product = {

    name: "apple",
    price: 999999,
    rating: 4.5,
    category: 'mobiles',
    stock: true,
    specifications: {

        disply: 'amoled',
        battery: '5000mah',
        os: 'ios',
        hardware: {
            ram: '4gb',
            memory: '10gb',
        },
        size: 'big'
    },
    serviceCenters : ['rajam', 'vizag', 'malladugu', 'dhuvvandi', 'jammalamadugu']

}


console.log(product);

console.log("-----------------------------------------")

// console.log(product.serviceCenters);
// console.log(product.specifications.battery);

// console.log(product.specifications.hardware.ram);
// console.log(product.serviceCenters[4]);


// product.specifications.battery = '10000mah'
// product.serviceCenters[0] = 'srikakulam';


delete product.specifications.battery;
delete product.serviceCenters[0];

console.log(product);

