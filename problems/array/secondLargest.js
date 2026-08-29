const nums = [4, 4, 4];

const secondLargest=(arr)=>{

    if (arr.length<2) {
        return null;
    }

    let largest = -Infinity; // 5 8
    let secondLargest = -Infinity;// -Infinity 5 null

    for (const num of arr) {
        if (num>largest) {
            secondLargest = largest;
            largest = num;
        } else if (num > secondLargest && largest !== num) {
            secondLargest = num;
        }
        
    }

       return secondLargest === -Infinity ? null : secondLargest;
}

console.log(secondLargest(nums));
