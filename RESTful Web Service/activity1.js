// Review Asynchronous File
// Writing the Load/Initialize Function
// Writing the Store List Function
// Test the Helper Functions

const fs = require('fs');

function loadInitializeList (file, cb){
  fs.readFile(file, 'utf-8', (err, data)=>{
  if (err){
    cb([]);
  }else{
    cb(JSON.parse(data || '[]'));
  }
});
}

function storeList(file, list){
  fs.writeFile(file,JSON.stringify(list), (err)=>{
    if(err){
      console.log('Error: file cannot be written');
    }else{
      console.log('File has been successfully written');

    }
  })
}
//Start of the script

//Check for the correct invocation
if (process.argv.length !== 3){
  console.log('Missing Argument');
  return;
}
let myfile = 'data.json';
loadInitializeList('data.json',(list)=>{
  if (list.length === 0){
    list = JSON.parse(process.argv[2]);
  }

  //Double the number in the list
  list.forEach((element, i)=>{
    list[i] = element * 2;
  });

  //store the list back to the file
  storeList(myfile, list);
});
 
 