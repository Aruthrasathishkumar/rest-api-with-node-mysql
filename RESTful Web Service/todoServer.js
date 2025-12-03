//Implementing the POST Method
// Implementing the GET Method
// Implementing the DELETE Method
// Implementing the PUT Method

//Add dependencies
const fs = require('fs');
const http = require('http');
const {URL} = require('url');

//Helper Functions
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
      console.log('File has been written successfully');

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

//Handlers
const PUTHandler = (file,index, newItem, cb)=>{
  loadInitializeList(file, (list)=>{
    if(index>=list.length){
      cb('404', 'NOT FOUND');
    }else{
      for(key in newItem){
        list[index][key] = newItem[key];
      }
      storeList(file,list);
      cb(200, 'OK\n');
    }
  });
}
const DELETEHandler = (file, index, cb)=>{
  loadInitializeList(file, (list)=>{
    if(index >= list.length){
      cb('404', 'NOT FOUND');
    }else{
      list.splice(index,1);
      storeList(file,list);
      cb(200, 'OK\n');
    }
  });
}
const POSTHandler = (file, newItem, cb)=>{
  loadInitializeList(file, (list)=>{
    list.push(newItem);
    storeList(file, list);
    cb(200, 'OK\n');
  });
}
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
        POSTHandler(shopFile, query, (statusCode, response)=>{
          res.setHeader('Content-Type','text/plain; charset="utf8"');
          res.writeHead(statusCode);
          res.end(response);
        });
      }else if (path === 'todo'){
        POSTHandler(todoFile, query, (statusCode, response)=>{
          res.setHeader('Content-Type','text/plain; charset="utf8"');
          res.writeHead(statusCode);
          res.end(response);
        });      
        }else {
        res.setHeader('Content-Type','text/plain; charset="utf8"');
        res.writeHead(400);
        res.end('BAD REQUEST');
      }
      break;
      case 'GET': if (path === 'shop'){
          res.setHeader('Content-Type','application/json');
          res.statusCode = 200;
          let stream = fs.createReadStream(shopFile);
          stream.pipe(res);
          stream.on('error', (err)=>{
            if (err.code === 'ENOENT'){
              res.statusCode = 404;
              res.end('NOT FOUND');
            }else{
              res.statusCode = 500;
              res.end('Internal Server Error');
            }
          });
      }else if (path === 'todo'){
        res.setHeader('Content-Type','application/json');
          res.statusCode = 200;
          let stream = fs.createReadStream(todoFile);
          stream.pipe(res);
          stream.on('error', (err)=>{
            if (err.code === 'ENOENT'){
              res.statusCode = 404;
              res.end('NOT FOUND');
            }else{
              res.statusCode = 500;
              res.end('Internal Server Error');
            }
          });
      }else {
          res.setHeader('Content-Type','text/plain; charset="utf8"');
          res.writeHead(400);
          res.end('BAD REQUEST');      }
      break;
      case 'DELETE': if (path === 'shop'){
          DELETEHandler(shopFile,  index, (statusCode, response)=>{
            res.setHeader('Content-Type','text/plain; charset="utf8"');
            res.writeHead(statusCode);
            res.end(response);
        });        
        }else if (path === 'todo'){
          DELETEHandler(todoFile,  index, (statusCode, response)=>{
            res.setHeader('Content-Type','text/plain; charset="utf8"');
            res.writeHead(statusCode);
            res.end(response);
          });       
        }else {
        res.setHeader('Content-Type','text/plain; charset="utf8"');
        res.writeHead(400);
        res.end('BAD REQUEST');
      }
      break;
      case 'PUT': if (path === 'shop'){
        PUTHandler(shopFile, index, query, (statusCode, response)=>{
              res.setHeader('Content-Type','text/plain; charset="utf8"');
              res.writeHead(statusCode);
              res.end(response);
          }); 
      }else if (path === 'todo'){
            PUTHandler(todoFile, index, query, (statusCode, response)=>{
              res.setHeader('Content-Type','text/plain; charset="utf8"');
              res.writeHead(statusCode);
              res.end(response);
            }); 
          }else {
          res.setHeader('Content-Type','text/plain; charset="utf8"');
          res.writeHead(400);
          res.end('BAD REQUEST');      }
      break;
      default: 
        res.end('Invalid method');
    }
}
//Server Code 
const server = http.createServer(reqHandler);

const port = 3032;
server.listen(port, ()=>{
  console.log(`The server is listenning on port ${port}`);
})
