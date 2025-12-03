// Using the Path Module

// Step 1: Import the 'path' module
const path = require('path');

// Step 2: Split the current directory path into an array using 'path.sep'
const folders = __dirname.split(path.sep);

// Step 3: Iterate over the array and print each folder name
for (const folder of folders){
  console.log(folder);
}

// Step 4: Recreate the path using 'path.join' and assign it to 'newpath'
let newpath = path.sep;
for (let i = 0; i < folders.length; i++) {
  newpath = path.join(newpath, folders[i]);
}
console.log(newpath);

