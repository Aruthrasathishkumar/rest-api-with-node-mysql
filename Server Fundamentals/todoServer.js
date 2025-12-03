// Updating the DELETE Method
const http = require('http');
const url = require('url');
var list = [];
//Request handler – defined as a named arrow function expression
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
   
    if(list.length === 0)
      res.end('Your To-Do list is empty. Well Done!!!');
    else{
      let message = '';
      message =list.map(function(item, i){
                 return (i+1) + ') ' + [item] ;
              }).join('\n');
      
    res.end(message);
    }
    
    break;
  case 'DELETE':
    path = url.parse(req.url).pathname;
    if (path.length === 0 || path === '/'){
      res.statusCode = 400;
      res.end('Missing index for item to be deleted');
    }else{
      let i = parseInt(path.slice(1),10);
    if (isNaN(i)){
        res.statusCode = 400;
        res.end('Invalid index value');
    } else{ 
        i--;
        if (!list[i]){
          res.end('Item not found')
        }else{
          list.splice(i,1);
          res.end('OK\n');
        }
    }
  }
    break;
  case 'PUT':
    res.end('In Put');
    break;
}

}
//Create the server
const server = http.createServer(reqHandler);
//Server listens on port 3000
server.listen(3000,()=>{
    console.log("the server is listening on port 3000")
});