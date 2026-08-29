function test() {
    let x = 10;

    return function () {
        console.log(x);
    };
}

let x = 100;

const fn = test();

x = 200;

fn();