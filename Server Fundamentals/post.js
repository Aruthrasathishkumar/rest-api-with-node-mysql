// Handling the POST Method
const http = require('http');
var list = [];

const reqHandler = (req,res)=>{
switch (req.method){
  case 'POST':
      let item = '';
      req.setEncoding('utf-8');
      req.on('data', (chunk)=>{
        item += chunk;
      });
      req.on('end', ()=>{
        list.push(item);
        console.log(list);
        res.end('OK\n')
      });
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