// Setting Up the Server Folders
// Setting Up the Routing Logic

const fs = require('fs');
const http = require ('http');
const {URL} = require('url');

function loadInitializeList(file, cb){
  fs.readFile(file, 'utf-8', (err, data)=>{
  if (err){
    cb([]);
  }else{
    cb(JSON.parse(data || '[]'));
  }
});
}
function storeList(file, list){
  fs.writeFile(file, JSON.stringify(list), (err)=>{
    if (err){
      console.log('Error: file cannot be written');
    }else{
      console.log('The file has been successfully written');
    }
  });
}
//Set up the folders
let todoFolder = './todo';
let shopFolder = './shop';

fs.readdir(todoFolder, (err, content)=>{
  if (err){ //folder does not exist
      fs.mkdir(todoFolder, (err)=>{
        if (err) throw err;
      })
  }
});

fs.readdir(shopFolder, (err, content)=>{
  if (err){ //folder does not exist
      fs.mkdir(shopFolder, (err)=>{
        if (err) throw err;
      })
  }
});

//JSON File Variables
const todoFile = './todo/todo.json';
const shopFile = './shop/shop.json';

const reqHandler = (req, res)=>{
  //parsing the URL using the WHATWG API
    const baseURL = 'http://'+req.headers.host+'/';
    const {pathname, searchParams} = new URL(req.url, baseURL);
    const endpoints = pathname.split('/');
    const path = endpoints[1];
    const index = parseInt(endpoints[2], 10);

    let entries = searchParams.entries();
    let query = Object.fromEntries(entries);

    const method = req.method.toUpperCase();

    switch (method){
      case 'POST': if (path === 'shop'){
          res.end(`In ${method} - in ${path} path`);
      }else if (path === 'todo'){
          res.end(`In ${method} - in ${path} path`);
      }else{
          res.end(`In ${method} - in an invalid path`);
      }
      break;
      case 'GET': if (path === 'shop'){
          res.end(`In ${method} - in ${path} path`);
      }else if (path === 'todo'){
          res.end(`In ${method} - in ${path} path`);
      }else{
          res.end(`In ${method} - in an invalid path`);
      }
      break;
      case 'DELETE': if (path === 'shop'){
          res.end(`In ${method} - in ${path} path`);
        }else if (path === 'todo'){
          res.end(`In ${method} - in ${path} path`);       
        }else {
          res.end(`In ${method} - in an invalid path`);
      }
      break;
      case 'PUT': if (path === 'shop'){
          res.end(`In ${method} - in ${path} path`);
      }else if (path === 'todo'){
          res.end(`In ${method} - in ${path} path`);
      }else {
          res.end(`In ${method} - in an invalid path`);
     }
      break;
      default: 
        res.end('Invalid method');
    }
}
//Server Code 
const server = http.createServer(reqHandler);


let port = 3032;
server.listen(port, ()=>{
  console.log(`The server is listening on port ${port}`);
});

