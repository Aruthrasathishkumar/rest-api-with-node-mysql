// Working with Asynchronous File API
//Task 1.1: Import fs and path modules
const fs = require('fs');
const path = require('path');

//Task 1.2: Copy the code for the reverseText function from Activity 1
function reverseText(text){ 
  //Complete the function code to reverse the words in text 
// WRITE YOUR CODE HERE
 let textArray = text.replace('\n', ' \n ').split(' ');
 let reverseArray = textArray.reverse();
 let reverseTxt = reverseArray.join(' ');
 return reverseTxt.replace(' \n ', '\n');
} 

//Task 1.3:Check the correct Invocation of the script
if (process.argv.length < 4){
  console.log(`Missing arguments.\nCorrect Invocation: node${path.basename(__filename)} [filename][Text]`);
  return;
}

//Task 2.1: Extract the filename and text from process.argv 
let filename = process.argv[2];
let text = process.argv[3];

// Task 2.2: Reverse the text
let reverseTxt = reverseText(text);

// Task 2.3: Use readFile to test if the file exists
fs.readFile(filename, {encoding:'utf-8'}, (err, content)=>{
  if (err){ //the file does not exist
      fs.writeFile(filename, reverseTxt, (err)=>{
        if (err) throw err;
        console.log('File is created');
      });
  }else{ //if the file exists
      fs.appendFile(filename, reverseTxt, (err)=>{
        if(err) throw err;
        console.log('Text appended to file');
      });
  }
});
