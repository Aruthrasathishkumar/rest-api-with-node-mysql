//Server Application
const mysql = require('mysql2');
const http = require('http');
const {URL} = require('url');
const users = require('./lib/users.js');
const books = require('./lib/books.js');

// Database Connection Object
function createConnection(){
  return mysql.createConnection({
    host : '127.0.0.1',
    user : 'root',
    port : 3306,
    multipleStatements : true,
    database : 'BorrowEase' 
  });
}

// Database Connection Termination Function 
function endConnection(db){
  db.end((err)=>{
  if(err){
    return console.log(`Error: ${err.message}`);
  }
});
}

// Request Handler 
const reqHandler = (req, res)=>{
  const db = createConnection();
  db.connect((err) => {
    if (err) {
      res.writeHead(500, 'Internal Server Error', { 'content-type': 'text/plain' });
      res.end(`Database connection error: ${err.message}`);
      return;
    }
  }); 
  //Complete the implementation of the requestHandler

   //CODIO SOLUTION BEGIN

  const baseUrl = `http://${req.headers.host}/`;
  const {pathname, searchParams} = new URL(req.url, baseUrl);
  const entries = searchParams.entries();
  const params = Object.fromEntries(entries);
  const method = req.method;

  switch(method) {
      case 'GET': if (pathname === '/users' || pathname === '/users/'){
                    users.listUsers(db, (statusCode, statusMessage, response)=>{
                      res.writeHead(statusCode, statusMessage,{'content-type' : 'text/plain'} );
                      res.end (response); 
                      // End MySQL Connection
                      endConnection(db);
                    });
                  }else if (pathname === '/books/available' || pathname === '/books/available/'){
                    books.listAvailableBooks(db, (statusCode, statusMessage, response)=>{
                      res.writeHead(statusCode, statusMessage,{'content-type' : 'text/plain'});
                      res.end (response);                       
                      // End MySQL Connection
                      endConnection(db);
                    }); 
                  }else{
                    res.writeHead(405, 'Not Allowed', {'content-type' : 'text/plain'} );
                    res.end ('Invalid path');
                    endConnection(db); 
                  }
        break;
      case 'POST': if (pathname === '/users' || pathname === '/users/'){
                    users.addUser(db, params, (statusCode, statusMessage, response)=>{
                      res.writeHead(statusCode, statusMessage, {'content-type' : 'text/plain'} );
                      res.end (response); ;
                      // End MySQL Connection
                      endConnection(db); 
                    });

                  }else if (pathname === '/books' || pathname === '/books/'){
                          books.addBook(db, params, (statusCode, statusMessage, response)=>{
                            res.writeHead(statusCode, statusMessage, {'content-type' : 'text/plain'} );
                            res.end (response); 
                            // End MySQL Connection
                            endConnection(db);
                          });
                  }else if (pathname === '/borrow' || pathname === '/borrow/'){
                          books.borrowBook(db, params, (statusCode, statusMessage, response)=>{
                            res.writeHead(statusCode, statusMessage, {'content-type' : 'text/plain'} );
                            res.end (response); 
                            // End MySQL Connection
                            endConnection(db);
                          });
                  }else if (pathname === '/return' || pathname === '/return/'){
                            books.returnBook(db, params, (statusCode, statusMessage, response)=>{
                              res.writeHead(statusCode, statusMessage, {'content-type' : 'text/plain'} );
                              res.end (response); 
                              // End MySQL Connection
                              endConnection(db);
                            });  
                  }else{
                    res.writeHead(405, 'Not Allowed', {'content-type' : 'text/plain'} );
                    res.end ('Invalid path'); 
                    endConnection(db);
                  }
        break;  
      default: res.writeHead(405, 'Not Allowed', {'content-type' : 'text/plain'} );
              res.end ('Invalid method'); 
              endConnection(db);

    }
  
}


const server = http.createServer(reqHandler);
const port = 3030; 
server.listen(`${3030}`, ()=>{
  console.log(`Server listening on port ${port}`);
});



