var task = (value) => {

    return new Promise((resolve, reject) => {

        if (value) {
            setTimeout(() => {
                resolve('data loaded');
            }, 2000);

        } else {
            reject('failed to load the data');
        }


    });
}


task(true)
    .then((message) => console.log('success message -> ', message))
    .catch((error) => console.log('faild message ->', error));