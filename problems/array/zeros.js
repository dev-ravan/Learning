const arr = [0, 1, 0, 3, 12];

// Output:
// [1, 3, 12, 0, 0]

function moveZeros(arr) {
  let withoutZeros = [];
  let withZeros = [];

  for (const num of arr) {
    if (num !== 0) {
      withoutZeros.push(num)
    }else{
      withZeros.push(num);
    }
  }

  return [...withoutZeros,...withZeros]
}

console.log(moveZeros(arr));
