const numbers = [5, 12, 8, 21, 3];

const findLargestNumber = (arr) => {
  if (arr.length === 0) {
    return null;
  }

  let largest = arr[0];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }
  return largest;
};

console.log(findLargestNumber(numbers));
