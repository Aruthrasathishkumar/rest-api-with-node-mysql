//Nodejs Basic Server
// Exploring the Request Headers
const http = require("http");
const server = http.createServer((req, res) =>{
  
  console.log("The request Header is: ");
  console.log(req.headers);
  res.end(req.headers['user-agent']);
});
server.listen(3000, function(){
  console.log("Server running on 3000");
});