// Working with Files

//step 1: Import the File System and path Modules
const fs = require('fs');
const path = require('path');

//step 2: Extract the name of the folders in the working path to an array and print it to the screen
const folderNames = __dirname.split(path.sep);
console.log(folderNames);

//step 3: Write Folder Names to a File (fileWrite.txt)
for (const element of folderNames) {
  fs.writeFileSync("fileWrite.txt", element + "\n");
};

//step 4: Append Folder Names to Another File (fileAppend.txt)
for (const element of folderNames) {
  fs.appendFileSync("fileAppend.txt", element + "\n");
};

//step 5: Read the folder names from `fileAppend.txt` into the string `folderStr` 
const folderStr = fs.readFileSync('fileAppend.txt', 'utf-8');

//step 6:Recreate the Full Path Name
let newPath = folderStr.replaceAll('\n', path.sep);

//step 7: Print the recreated path
console.log(newPath);