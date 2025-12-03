// Working with Directories

//step 1: Import the file system module
const fs = require('fs');


//step 2: Verify the correct invocation of the Script
if (process.argv.length < 3) {
  console.log('Error: Missing arguments');
  return;
}

//step 3: Create folders
for (let i = 2; i < process.argv.length; i++) {
  fs.mkdirSync(process.argv[i]);
}
    

//step 4: Print directory contents
let files = fs.readdirSync(".");
console.log(files);

//step 5: Delete folders
for (let i = 2; i < process.argv.length; i++) {
  fs.rmdirSync(process.argv[i]);
}

//step 6: Print directory contents again
files = fs.readdirSync(".");
console.log(files);
  