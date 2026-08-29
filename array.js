const words = ["apple", "banana", "apple", "orange", "banana", "apple"];

const count = new Map();

for (const fruit of words) {
    count.set(fruit,(count.get(fruit)||0)+1)
}

let nonRepeatingWord ="";

for (const word of words) {
    if (count.get(word) === 1) {
        nonRepeatingWord = word
        break
    }
}

console.log(nonRepeatingWord);

let maxCount = 0;

let frequentWord ="";

for (const [word,freq] of count) {
    if(freq>maxCount){
        maxCount= freq;
        frequentWord = word;
    }
}

console.log(frequentWord);

const groups = {};

for (const word of words) {
    const first= word[0];

    groups[first] = [].push(word)

}

console.log(groups);
