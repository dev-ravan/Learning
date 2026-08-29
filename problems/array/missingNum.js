const arr = [1, 2, 4, 5];

// Output:
// 3

function findMissingNumber(arr) {

const n = arr.length + 1;

const expectedSum = (n*(n+1)/2);

let actualSum = 0;

for (const num of arr) {
    actualSum += num;
}

return expectedSum - actualSum;


}

console.log(findMissingNumber(arr));
