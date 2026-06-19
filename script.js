// Original story
let story = 'Last weekend, I took literally the most beautiful bike ride of my life. The route is called "The 9W to Nyack" and it stretched all the way from Riverside Park in Manhattan to South Nyack, New York. It was literally breathtaking! The views of the Hudson River Valley were amazing. The ride had a few challenging hills, but they were worth it. One hill was so steep that I almost said a bad word!';

let storyWords = story.split(' ');

const unnecessaryWord = 'literally';
const misspelledWord = 'beautifull';
const badWord = 'bad';

// Task 1: View array
console.log("Story as Array:");
console.log(storyWords);

// Task 2: Join array back into string
console.log("\nOriginal Story:");
console.log(storyWords.join(' '));

// Task 3 & 4: Count words
let count = 0;

storyWords.forEach((word) => {
  count++;
});

console.log("\nWord Count:", count);

// Task 5 & 6: Remove unnecessary word
storyWords = storyWords.filter((word) => {
  return word !== unnecessaryWord;
});

console.log("\nAfter Removing 'literally':");
console.log(storyWords.join(' '));

// Task 7: Fix misspelled word
storyWords = storyWords.map((word) => {
  return word === misspelledWord ? 'beautiful' : word;
});

console.log("\nAfter Spell Check:");
console.log(storyWords.join(' '));

// Task 8: Find bad word index
let badWordIndex = storyWords.findIndex((word) => {
  return word === badWord;
});

console.log("\nBad Word Index:", badWordIndex);

// Task 9: Replace bad word
if (badWordIndex !== -1) {
  storyWords[badWordIndex] = 'really';
}

console.log("\nAfter Replacing Bad Word:");
console.log(storyWords.join(' '));

// Task 10: Check word lengths
let lengthCheck = storyWords.every((word) => {
  return word.length <= 10;
});

console.log("\nAll Words <= 10 Characters?", lengthCheck);

// Task 11: Find long word(s)
let longWords = storyWords.filter((word) => {
  return word.length > 10;
});

console.log("\nWords Longer Than 10 Characters:");
console.log(longWords);

// Final Story
console.log("\n=== FINAL STORY ===");
console.log(storyWords.join(' '));