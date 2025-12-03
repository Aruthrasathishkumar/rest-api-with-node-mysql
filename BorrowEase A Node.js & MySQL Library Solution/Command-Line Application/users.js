//Users.js
exports.addUser = (db, params,cb)=>{
//CODIO SOLUTION BEGIN
let sql = `INSERT INTO users (name, email) VALUES (?, ?)`;
let values = [params.name, params.email];
db.query(sql, values, (err, results)=>{
  if (err){
      cb(`Error: ${err.message}`);
  }else {
    cb(`Users added successfully`);
  }
});
//CODIO SOLUTION END
}

exports.listUsers = (db,cb)=>{
//CODIO SOLUTION BEGIN
  let sql = `SELECT * FROM users`;
  db.query(sql, (err, results)=>{
    if (err){
      cb(`Error: ${err.message}`);
    }else{
      if (results.length === 0){
        cb('The are no registered users.')
      }else{
      let response = 'Users List\n';
      results.forEach((user, i)=>{
        response += `${i+1}) ${user.name}\n`;
      });
      cb(response);
    }
    }
  });
//CODIO SOLUTION END
}