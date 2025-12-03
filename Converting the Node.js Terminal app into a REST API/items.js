// Updating items.js to Standardize Responses
exports.add = (db, params, cb)=>{
  let sql = `INSERT INTO items (name, price, stock, category) VALUES (?, ?, ?, ?)`;
  let values = [params.name, params.price, params.stock, params.category];
  db.query(sql, values, (err, results)=>{
    if (err)
      cb(500, 'INTERNAL SERVER ERROR', err.message);
    else 
      cb(200, 'OK', 'Item added successfully');
  });
}

exports.display = (db, cb)=>{
  let sql = `SELECT * FROM items`;
  db.query(sql, (err, results)=>{
    if (err)
      cb(500, 'INTERNAL SERVER ERROR', err.message);
    else
      cb(200, 'OK', results);
  });
}

exports.delete = (db, params, cb)=>{
  let sql = `DELETE FROM items WHERE id = ?`;
  let values = [params.id];
  db.query(sql, values, (err, results)=>{
    if (err)
     cb(500, 'INTERNAL SERVER ERROR', err.message);
    else 
      cb(200, 'OK', 'Item deleted successfully');
  });
}
exports.getItemStock = (db, params, cb) => {
  let sql = `CALL GetItemStock(?, @totalStock);SELECT @totalStock`;
  let values = [params.id];
  db.query(sql, values, (err, results) => {
    if (err) {
      cb(500, 'INTERNAL SERVER ERROR', `Error: ${err.message}`);
    } else {
      const stockValue = results[1][0]['@totalStock'];
      cb(200, 'OK', stockValue);
    }
  });
};