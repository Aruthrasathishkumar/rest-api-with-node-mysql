// Setup the Routing Logic

const http = require('http');

const reqHandler = (req,res)=>{
switch (req.method){
  case 'POST':
    res.end('In Post');
    break;
  case 'GET':
    res.end('In Get');
    break;
  case 'DELETE':
    res.end('In Delete');
    break;
  case 'PUT':
    res.end('In Put');
    break;
}

}

const server = http.createServer(reqHandler);

server.listen(3000,()=>{
    console.log("the server is listening on port 3000")
});