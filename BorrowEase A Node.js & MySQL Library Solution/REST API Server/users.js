// Updated users.js
exports.addUser = (db, params, cb)=>{
let sql = `INSERT INTO users (name, email) VALUES (?, ?)`;
let values = [params.name, params.email];
db.query(sql, values, (err, results)=>{
  if (err){
      cb(500, 'INTERNAL SERVER ERROR',`Error: ${err.message}`);
  }else {
    cb(200, 'OK',`Users added successfully`);
  }
});
}

exports.listUsers = (db,cb)=>{
  let sql = `SELECT * FROM users`;
  db.query(sql, (err, results)=>{
    if (err){
      cb(500, 'INTERNAL SERVER ERROR',`Error: ${err.message}`);
    }else{
      let response = 'Users List\n';
      results.forEach((user, i)=>{
        response += `${i+1}) ${user.name}\n`;
      });
      cb(200, 'OK', response);
    }
  });
}
