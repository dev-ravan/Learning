// function greet(name = "Guest") {
//     return "Hello " + name;
// }

// console.log(greet(undefined));
// console.log(greet(null));



// function add(a, b = 10) {
//     return a + b;
// }

// console.log(add(5));
// console.log(add(5, 20));
// console.log(add(5, undefined));
// console.log(add(5, null));

// function sayHi() {
//     console.log("Hi");
// }

// const result = sayHi();

// console.log(result);

function greet() {
    return "Hello";
}

function execute(fn) {
    return fn();
}

console.log(execute(greet()));