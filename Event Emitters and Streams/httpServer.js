// HTTP Servers and EventEmitters
const http = require('http');
const fs = require('fs');

const server = http.createServer();
server.on('request', (req, res)=>{
    fs.readdir(__dirname,(err, folderList)=>{
        if (err){
            res.end('Internal Server error');
        }
        else{
            res.end(folderList.toString()+'\n');
        }

    });
});
server.listen(3000,()=>{
    console.log('Server listening on port 3000');
});
