// Adding a new route to display menu items by code

const http = require('http');
const {URL} = require('url');
const fs = require('fs');


let file = "menu.json";
let wfile = "welcome.txt";

//helper functions
//Store the menu 
function storeMenu(file, menu) {
    fs.writeFile(file, JSON.stringify(menu), 'utf8', function(err) {
      if (err) {
          console.log('Unable to store the menu file.');
      }else{
          console.log('the menu file has been successfully saved.');
      }
    });
  }
//Load/Initialize menu
function loadOrInitializeMenuArray(file, cb){
  fs.readFile(file, {encoding:'utf-8'}, (err, data)=>{
    if (err){ //file does not exist
        cb([]);
    }
    else{
        var menu = JSON.parse(data || '[]');
        //console.log('load',menu);
        cb(menu);
    }
  });
}

//Handlers
const handlers = {};

handlers.delete = function(file, code, cb){
    loadOrInitializeMenuArray(file, (menu)=>{
        let index = menu.findIndex(item => item.code === code);
        if(index === -1){
            console.log('item Not found');
            cb(404, 'NOT FOUND');
        }else{
            menu.splice(index,1);
            console.log('item removed from menu',menu);
            storeMenu(file, menu);
            cb(200, 'OK');
        }
    });   
}
handlers.update = function (file, code, query, cb){
    loadOrInitializeMenuArray(file, (menu)=>{
        let index = menu.findIndex(item => item.code === code);
        if(index === -1){
            console.log('item Not found');
            cb(404, 'NOT FOUND');

        }else{
            for (let prop in query){
                menu[index][prop] = query[prop];
            }
            storeMenu(file,menu);
            cb(200,'OK');
        }
    });
}


handlers.post = function(file, query, cb){
    loadOrInitializeMenuArray(file, (menu)=>{
      let index = menu.findIndex(item => item.code === query.code);
        if(index === -1){
            menu.push(query);
             console.log('New item saved to file',menu);
             storeMenu(file, menu);
             cb(200, 'OK');
             
        }else{
            console.log('Item already exists');
            cb(400, 'BAD REQUEST');
            
        }
    });
    
}

handlers.get = (file, code, cb)=>{
    loadOrInitializeMenuArray(file, (menu)=>{
        let index = menu.findIndex(item => item.code === code);
        if(index === -1){
            console.log('item Not found');
            cb(404, 'NOT FOUND');
        }else{
            cb(200, JSON.stringify(menu[index]));
        }
    });
}

handlers.request = function (req, res){
    const baseURL = 'http://'+ req.headers.host + '/'; 
    const {pathname,searchParams} = new URL(req.url, baseURL); 

    //Extracting the path and index from pathname
    const endpoint = pathname.split('/');
    const path = endpoint[1];
    const code = endpoint[2];
    //console.log(`code:${code}`)

    //converting the searchParams to native JS object
    let enteries = searchParams.entries();
    let query = Object.fromEntries(enteries);
    console.log(query);

    //Get the HTTP method
    const method = req.method.toUpperCase();

    //Route based on the request method
    switch (method){
        case 'GET': if(path === 'menu'){
                      if(typeof(code) !== "undefined" ){
                          handlers.get(file, code, (statusCode,resStr)=>{
                                if (statusCode === 200){
                                    res.setHeader('content-type','application/json');
                                }else {
                                    res.setHeader('content-type','text/plain; charset="utf-8"');

                                }
                                res.writeHead(statusCode);
                                res.end(resStr);
                            });
                      }else{
                        res.setHeader('content-type','application/json');
                        res.statusCode = 200;
                        let stream = fs.createReadStream(file);
                        stream.pipe(res);
                        stream.on('error', function(err){
                            if (err.code === 'ENOENT'){
                                res.statusCode = 404;
                                res.end('NOT FOUND');
                            }else{
                                res.statusCode = 500;
                                res.end(' INTERNAL SERVER ERROR');
                            }
                        });
                      }
                    }else { //Return the Welcome String
                        res.setHeader('content-type','text/plain; charset="utf-8"');
                        res.statusCode = 200;
                        let stream = fs.createReadStream(wfile);
                        stream.pipe(res);
                    stream.on('error', function(err){
                        if (err.code === 'ENOENT'){
                            res.statusCode = 404;
                            res.end('NOT FOUND');
                        }else{
                            res.statusCode = 500;
                            res.end('INTERNAL SERVER ERROR');
                        }
                      });
                    }
                break;

        case 'POST': if (path === 'menu'){
                        handlers.post(file,query,(statusCode,resStr)=>{
                            res.setHeader('content-type','text/plain; charset="utf-8"');
                            res.writeHead(statusCode);
                            res.end(resStr);
                        });  
                    }else{
                        res.setHeader('content-type','text/plain; charset="utf-8"');
                        res.writeHead(400);
                        resStr = 'BAD REQUEST';
                        res.end(resStr);
                    }
                break;

        case'DELETE': if(path === 'menu'){
                        handlers.delete(file, code, (statusCode,resStr)=>{
                            res.setHeader('content-type','text/plain; charset="utf-8"');
                            res.writeHead(statusCode);
                            res.end(resStr);
                        });
                    }else{
                        res.setHeader('content-type','text/plain; charset="utf-8"');
                        res.writeHead(400);
                        resStr = 'BAD REQUEST';
                        res.end(resStr);
                    }
                break;
        case 'PUT': if(path === 'menu'){
                        handlers.update(file, code, query,(statusCode,resStr)=>{
                            res.setHeader('content-type','text/plain; charset="utf-8"');
                            res.writeHead(statusCode);
                            res.end(resStr);
                        });
                    }else{
                        res.setHeader('content-type','text/plain; charset="utf-8"');
                        res.writeHead(400);
                        resStr = 'BAD REQUEST';
                        res.end(resStr);
                    }
                break;
        default: 
                res.setHeader('content-type','text/plain; charset="utf-8"');
                res.writeHead(400);
                resStr = 'BAD REQUEST';
                res.end(resStr);
    }
}

const server = http.createServer(handlers.request);
server.listen(3030, function(){
    console.log('Server running on port 3030 ....');
});

