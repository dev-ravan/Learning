// console.log("Start");

// setTimeout(() => {
//     console.log("Timer");
// },0);

// Promise.resolve().then(() => {
//     console.log("Promise");
// });

// console.log("End");

// console.log("A");

// setTimeout(() => {
//     console.log("B");
// }, 0);

// Promise.resolve().then(() => {
//     console.log("C");
// });

// console.log("D");

// 1. output: A D C B
// here first the synchronous code is executed, then the microtask queue (Promise) is executed, and finally the macrotask queue (setTimeout) is executed.

// console.log(1);

// setTimeout(() => {
//     console.log(2);
    
//     Promise.resolve().then(() => {
//         console.log(3);
//     });
// }, 0);

// Promise.resolve().then(() => {
//     console.log(4);
// });

// console.log(5);
// // output: 1 5 4 2 3


// async function demo() {
//     console.log("X");
//     await Promise.resolve();
//     console.log("Y");
// }

// console.log("A");
// demo();
// console.log("B");

// output: A X B Y

console.log("A");

setTimeout(() => {
    console.log("B");

    Promise.resolve().then(() => {
        console.log("C");
    });

    console.log("D");
}, 0);

Promise.resolve().then(() => {
    console.log("E");

    setTimeout(() => {
        console.log("F");
    }, 0);
});

console.log("G");