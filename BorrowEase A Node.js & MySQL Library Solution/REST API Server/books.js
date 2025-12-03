

exports.addBook = (db, params, cb)=>{
  let sql = `INSERT INTO books (title, author) VALUES (?, ?)`;
  let values = [params.title, params.author];
  db.query(sql, values, (err, results)=>{
    if (err){
      cb(500, 'INTERNAL SERVER ERROR',`Error: ${err.message}`);
    }else {
      cb(200, 'OK',`Book added successfully`);
    }
  });
}

exports.borrowBook = (db, params, cb)=>{
  let sql = `SELECT * FROM books WHERE id = ?`;
  let values = [params.book_id];
  db.query(sql, values, (err, results)=>{
    if (err){
      cb(500, 'INTERNAL SERVER ERROR',`Error: ${err.message}`);
    }else{
      if (results[0].borrowed_by === null){
        sql = `Update books SET borrowed_by = ? WHERE id = ?`;
        values = [params.user_id, params.book_id];
        db.query(sql, values, (err, results)=>{
          if (err){
            cb(500, 'INTERNAL SERVER ERROR',`Error: ${err.message}`);
          }else{
            cb(200, 'OK',`The status for the book with ID: ${params.book_id} has been updated to Borrowed`)
          }
        });
      }else{
        cb(200, 'OK',`The book with ID: ${params.book_id} is currently not available for borrowing`);
      }
    }

  });
}

exports.returnBook = (db, params, cb)=>{
  let sql = `Update books SET borrowed_by = NULL WHERE id = ?`
  let values = [params.book_id];
  db.query(sql, values, (err, results)=>{
    if (err){
      cb(500, 'INTERNAL SERVER ERROR',`Error: ${err.message}`);
    }else{
      cb(200, 'OK',`The status for the book with ID: ${params.book_id} has been updated to Available`)
    }
  })
}

exports.listAvailableBooks = (db, cb)=>{
  let sql = `SELECT * FROM books`;
  db.query(sql, (err, results)=>{
    if (err){
      cb(500,'INTERNAL SERVER ERROR',`Error: ${err.message}`);
    }else{
        let response = 'List of Available Books\n';
        let i = 1;
        results.forEach((book)=>{
          if (book.borrowed_by === null)
          response += `${i++}) Book ID: ${book.id} Title: ${book.title} Author: ${book.author}\n`;
        });
        if (i === 1){
          cb(200, 'OK','All books have been borrowed');
        }else{
          cb(200, 'OK',response);
        }
    }
  });
}



