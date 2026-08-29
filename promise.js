// console.log("Start");

// const promise = new Promise((resolve) => {
//     console.log("Inside Promise");
//     resolve("Done");
// });

// promise.then((value) => {
//     console.log(value);
// });

// console.log("End");

// function Person(name) {
//     this.name = name;
// }

// const p1 = new Person("Vel");
// const p2 = new Person("John");

// console.log(p1.name);
// console.log(p2.name);
// console.log(p1 === p2);

let number = 10;

// const promise = new Promise((resolve,reject)=>{
//     if(number>0)return resolve("Positive")
//     reject("Negative")
//     console.log("lohhhhh");
// })

// promise.then((success)=>{
//     console.log(success);
// }).catch((e)=>console.log(e)
// )

// let number = 5;

// const promise = new Promise((resolve, reject)=>{
//     if(number % 2 === 0) return resolve("Even")
//     reject("Odd")
// })

// promise.then((success)=>
//     console.log(success)
// ).catch((e)=>console.log(e)
// )

// let age = 5;

// const promise = new Promise((resolve, reject)=>{
//     if(age >= 18) return resolve("Eligible to vote")
//     reject("Not Eligible")
// })

// promise.then((success)=>
//     console.log(success)
// ).catch((e)=>console.log(e)
// )

// const promise = new Promise((resolve, reject)=>{
//     console.log("Starting Download...");

//     setTimeout(()=>{
//         return resolve("Download Complete");
//     },4000)
// })

// promise.then((value)=>{
//     console.log(value);
// })

// Promise.resolve(10)
//   .then((val) => val * 2)
//   .then((val) => val * 5)
//   .then((val) => val - 10)
//   .then((val) => console.log(val));

// Promise.resolve("JavaScript")
//   .then((val) => val.toUpperCase())
//   .then((val) => `${val} IS AWESOME`)
//   .then((val) => console.log(val));

// const promise = new Promise((resolve, reject) => {
//   console.log("Fetching Student...");
//   setTimeout(() => {
//    return resolve({
//       id: 101,
//       name: "Vel",
//       marks: 40,
//     });
//   }, 2000);
// });

// promise
//   .then((value) => {
//     if (value.marks >= 50) return value;
//     throw new Error("Student Failed");
//   })
//   .then((value) => {
//     return {
//       ...value,
//       grade: "Pass",
//     };
//   })
//   .then((value) => {
//     console.log(`Student Name: ${value.name}`);
//     console.log(`Grade: ${value.grade}`);
//   })
//   .catch((e) => console.log(e.message));

// function fetchUser() {
//   let user = {
//     id: 2,
//     name: "vel",
//   };

//  return new Promise((resolve)=>{
//     setTimeout(() => {
//     return resolve(user);
//   }, 2000);
//  })

// }

//  function fetchOrders(userId) {
//   let orders = [
//     {
//       orderId: 1,
//       product: "Laptop",
//     },
//     {
//       orderId: 2,
//       product: "Phone",
//     },
//   ];

//    return new Promise((resolve)=>{
//     setTimeout(() => {
//     return resolve(orders);
//   }, 2000);
//  })
// }

// const getOrders = () => {
//   return fetchUser().then((user) => {
//     return fetchOrders(user.id)
//   }).then((orders)=>console.log(orders)
//   );
// };

// getOrders()


// async function test() {
//   console.log("A");

//   const value = await Promise.resolve("B");

//   console.log(value);

//   console.log("C");
// }

// console.log("D");

// test();

// console.log("E");


console.log("1");


Promise.resolve().then(() => {
  console.log("3");
});

setTimeout(() => {
  console.log("2");
}, 0);
(async () => {
  console.log("4");

  await Promise.resolve();

  console.log("5");
})();

console.log("6");