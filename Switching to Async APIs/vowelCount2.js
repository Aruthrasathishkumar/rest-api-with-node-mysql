// Vowel Counting User Defined Function
//add required dependency
const fs = require('fs');
const path = require('path');


function vowelCount(fileContent){
// Count vowels in the file content
const vowels = ['a', 'e', 'i', 'o', 'u'];
let vowelCount = 0;

  for (let char of fileContent) {
    if (vowels.includes(char.toLowerCase())) {
      vowelCount++;
    }    
  }
console.log(`The number of vowels in the file is: ${vowelCount}`);
}

//check script invocation
if (process.argv.length !== 3){
    console.log(`Missing arguments\nUsage: node ${path.basename(__filename)} [file name]`);

    return;
}
//read the content of the file given as an argument on the command line
let filename = process.argv[2];

let fileContent = fs.readFileSync(filename, 'utf8');
vowelCount(fileContent);