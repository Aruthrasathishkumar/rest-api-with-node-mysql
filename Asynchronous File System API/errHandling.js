// The Error Object in Callbacks

//step 1: import the fs module
const fs = require('fs');

//steps 2 & 3: Read file using asynchronous file APIs
fs.readFile('nofile.txt', 'utf-8', (err, content)=>{
  if (err){
    console.log('file does not exist');
  }else{
    console.log('file exists');
    console.log(`File content\n${content}}`);
  }

});
