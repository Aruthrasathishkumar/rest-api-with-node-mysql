// Building a File Content Server Using Streams and Pipes
const http = require('http');
const fs = require('fs');

const server = http.createServer();
server.on('request', (req, res) => {
   let filename = '.' + req.url; 
  const rStream = fs.createReadStream(filename);
  rStream.pipe(res);
  rStream.on('error', (err)=>{
        res.end('Error reading the file \n');
  });
});
server.listen(8080,()=>{
    console.log('Server listening on port 8080');
});