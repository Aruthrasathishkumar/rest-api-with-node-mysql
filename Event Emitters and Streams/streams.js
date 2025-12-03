// Copying Files using Streams
//CODIO SOLUTION BEGIN
const fs = require('fs');
const path = require('path');

if (process.argv.length !== 4){
  console.log(`Usage: node ${path.basename(__filename)} [source] [destination]`);
  return;
}
const source = process.argv[2];
const dest = process.argv[3];

const rStream = fs.createReadStream(source);
const wStream = fs.createWriteStream(dest);

rStream.on('data', (chunk)=>{
  wStream.write(chunk);
});

rStream.on('end', ()=>{
  wStream.end();
})

rStream.on ('error', (err)=>{
  console.log(`File not found`);
});




