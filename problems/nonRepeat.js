
const text = "aabbbba"

const firstNonRepeating =(str)=>{
    let count = {};
    

    for (const char of str) {
        count[char] = (count[char]|| 0)+1 
    }

    for (const key of str) {
       if (count[key] === 1) {
         return key;
       }
    }
    return null;
}

console.log(firstNonRepeating(text));
