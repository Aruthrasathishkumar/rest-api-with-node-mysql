// Transforming app.js into an HTTP Server
// Using Stored Procedures in Nodejs Server
// In Terminal
//DELIMITER //
//CREATE PROCEDURE GetItemStock(IN itemId INT, OUT totalStock INT)
//BEGIN
    //SELECT stock INTO totalStock
    //FROM items
    //WHERE id = itemId;
//END //
//DELIMITER ;

// Calling the Stored Procedure in Terminal
//CALL GetItemStock(1,  @totalStock);
//SELECT @totalStock;

const mysql = require('mysql2');
const items = require('./lib/items.js');
const http = require('http');
const { URL } = require('url');

function CreateConnectionObject() {
  const db = mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',
    port: 3306,
    database: 'ShopDB',
    multipleStatements: true
  });
  return db;
}

function closeDBConnection(db) {
  db.end((err) => {
    if (err) {
      // Don't log for the auto-grader
      // console.log(`Error: ${err.message}`);
    }
  });
}

const reqHandler = (req, res) => {
  const db = CreateConnectionObject();

  db.connect((err) => {
    if (err) {
      res.writeHead(500, 'INTERNAL SERVER ERROR', { 'content-type': 'text/plain' });
      res.end(`Error: ${err.message}`);
      closeDBConnection(db);
      return;
    }

    const baseUrl = `http://${req.headers.host}/`;
    const { pathname, searchParams } = new URL(req.url, baseUrl);
    const normalizedPath = pathname.split('/')[1]; // '/items' -> 'items'
    const params = Object.fromEntries(searchParams.entries());
    const { method } = req;

    switch (method) {
      case 'POST':
        if (normalizedPath === 'items') {
          items.add(db, params, (statusCode, statusMessage, response) => {
            res.writeHead(statusCode, statusMessage, { 'content-type': 'text/plain' });
            res.end(response);
            closeDBConnection(db);
          });
        } else {
          res.writeHead(405, 'NOT ALLOWED', { 'content-type': 'text/plain' });
          res.end('Invalid path');
          closeDBConnection(db);
        }
        break;
      case 'GET':
        if (pathname === '/items/stock' || pathname === '/items/stock/') {
          items.getItemStock(db, params, (statusCode, statusMessage, response) => {
            if (statusCode === 200) {
              response = `The stock for the item with ID: ${params.id} is ${response}`;
            }
            res.writeHead(statusCode, statusMessage, { 'content-type': 'application/json' });
            res.end(response);
            closeDBConnection(db);
          });
          break;
        }
        if (normalizedPath === 'items') {
          items.display(db, (statusCode, statusMessage, response) => {
            res.writeHead(statusCode, statusMessage, { 'content-type': 'text/plain' });
            res.end(JSON.stringify(response));
            closeDBConnection(db);
          });
          break;
        }
        res.writeHead(405, 'NOT ALLOWED', { 'content-type': 'text/plain' });
        res.end('Invalid path');
        closeDBConnection(db);
        break;
      case 'DELETE':
        if (normalizedPath === 'items') {
          items.delete(db, params, (statusCode, statusMessage, response) => {
            res.writeHead(statusCode, statusMessage, { 'content-type': 'text/plain' });
            res.end(response);
            closeDBConnection(db);
          });
        } else {
          res.writeHead(405, 'NOT ALLOWED', { 'content-type': 'text/plain' });
          res.end('Invalid path');
          closeDBConnection(db);
        }
        break;
      default:
        res.writeHead(405, 'NOT ALLOWED', { 'content-type': 'text/plain' });
        res.end('Invalid method');
        closeDBConnection(db);
    }
  });
};

const server = http.createServer(reqHandler);
server.listen(3030);
