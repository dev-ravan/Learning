const arr = [1, 2, 3, 2, 4, 1, 5];

function removeDuplicates(arr) {
    let withoutDuplicate = []

    for (const num of arr) {
        if (!withoutDuplicate.includes(num)) {
            withoutDuplicate.push(num);
        }
    }
    return withoutDuplicate;
}

console.log(removeDuplicates(arr));
