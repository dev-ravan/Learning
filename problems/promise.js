// Task 1: Create a promise
// Write a function wait(ms) that returns a promise resolving after ms milliseconds.

function wait(time) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("");
    }, time);
  });
}

wait(1000).then(() => console.log("1 second passed"));

// Task 2: Resolve or reject
// Write checkAge(age) that returns a promise. It resolves with "Allowed" if age >= 18, otherwise rejects with "Not allowed". Handle both cases using .then() and .catch().

function checkAge(age) {
  return new Promise((resolve, reject) => {
    if (age >= 18) {
      resolve("Allowed");
    } else {
      reject("Not Allowed");
    }
  });
}

checkAge(32)
  .then((val) => console.log(val))
  .catch((err) => console.log(err));

// Task 3: Chaining
// Start with Promise.resolve(2). Chain .then() calls to multiply by 3, then add 4, then log the result. (Expected: 10)

Promise.resolve(2)
  .then((val) => val * 3)
  .then((val) => val + 4)
  .then((val) => console.log(val));


// Task 4: Finally
// Fake a loading spinner: log "Loading...", run a promise that may succeed or fail, and use .finally() to log "Done" in both cases.

function fakeRequest() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      Math.random() > 0.5 ? resolve("Data loaded") : reject("Request failed");
    }, 1000);
  });
}

console.log("Loading...");

fakeRequest()
  .then((data) => console.log(data))
  .catch((err) => console.log(err))
  .finally(() => console.log("Done"));