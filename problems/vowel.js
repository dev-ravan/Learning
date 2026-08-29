
const givenWord = "Hello"


const hasVowel = (x) => {
  const vowels = ["a", "e", "i", "o", "u"];
  let isVowel = false;
  for (const element of vowels) {
    if (x == element) {
      isVowel = true;
    }
  }
  return isVowel;
};

const countOfVowels = (word) =>{
    const lowerWord = word.toLowerCase()
     let count  = 0;
    for (let i = 0; i < lowerWord.length; i++) {
        if (hasVowel(lowerWord[i])) {
            count ++;
        }      
    }
    return count;
}

console.log(countOfVowels(givenWord));
