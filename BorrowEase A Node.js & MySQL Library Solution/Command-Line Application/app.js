//Terminal Application app.js

const mysql = require('mysql2');
const users = require('./lib/users.js');
const books = require('./lib/books.js');

// End Connection
function endConnection(db){
  db.end((err)=>{
  if(err){
    return console.log(`Error: ${err.message}`);
  }
});
}

const commands = ['addUser', 'listUsers', 'addBook', 'borrowBook', 'returnBook', 'listAvailableBooks'];


//Validate command
const command = process.argv[2];
if (process.argv.length < 3 || !commands.includes(command)) {
  console.log('Error: Invalid Command');
  return;
}

//Validate the JSON Object
const params = JSON.parse(process.argv[3] || '{}');
if (command !== "listAvailableBooks" && command !== "listUsers" && Object.keys(params).length === 0){
  console.log("Error: Improper JSON format.");
  return;
}

// Validate the number of arguments
if ((command === "listAvailableBooks" || command === "listUsers" ) && process.argv.length !== 3) {
    console.log("Error: listAvailableBooks does not require additional arguments.");
    return;
} 

if (command !== "listAvailableBooks" && command !== "listUsers" && process.argv.length !== 4) {
    console.log(`Error: ${command} requires exactly one JSON argument.`);
    return;
}

// MySQL Connection Object
const db = mysql.createConnection({
  host : '127.0.0.1',
  user : 'root',
  port : 3306,
  multipleStatements : true,
  database : 'BorrowEase'
});

//Connection Initiation
db.connect((err)=>{
  if(err){
    return console.log(`Error: ${err.message}`);
  }
});

// Execute Command
switch(command) {
    case 'addUser': 
      users.addUser(db, params, (results)=>{
        console.log(results);
        // End MySQL Connection
        endConnection(db); 
      });
      break;
    case 'listUsers': 
      users.listUsers(db, (results)=>{
        console.log(results);
        // End MySQL Connection
        endConnection(db);
      });
      break;  
    case 'addBook': 
      books.addBook(db, params, (results)=>{
        console.log(results);
        // End MySQL Connection
        endConnection(db);
      });
      break;
    case 'borrowBook': 
      books.borrowBook(db, params, (results)=>{
        console.log(results);
        // End MySQL Connection
        endConnection(db);
      });  
      break;
    case 'returnBook': 
      books.returnBook(db, params, (results)=>{
        console.log(results);
        // End MySQL Connection
        endConnection(db);
      });  
      break; 
    case 'listAvailableBooks': 
      books.listAvailableBooks(db, (results)=>{
        console.log(results);
        // End MySQL Connection
        endConnection(db);
      });  
      break;   
  }



