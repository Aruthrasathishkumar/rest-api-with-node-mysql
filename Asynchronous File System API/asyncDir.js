// Asynchronous APIs for Folder Management
//Task 1.1: Add required modules
const fs = require('fs');
const path = require('path');

//Task 1.2: Check the correct Invocation of the script 
if (process.argv.length < 3){
  console.log(`Missing arguments.\nCorrect Invocation: node ${path.basename(__filename)} [folder name]`);
  return;
}

//Task 2.1: Extract the folder name from process.argv
let foldername = process.argv[2];

//Task 2.2: Use readdir to test if the file exists
fs.readdir(foldername, (err, folderList)=>{
  if(err){ 
    fs.mkdir(foldername, (err)=>{
      if (err) throw err;
      console.log("Folder created");
    });
  }else{
    let folderPath = path.join(__dirname, foldername);
    console.log(`The path to the folder: ${folderPath}`);
  }
});


