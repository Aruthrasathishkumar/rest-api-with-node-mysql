//Nodejs Basic Server
//  Exploring the Request Url and Methods
const http = require("http");
const server = http.createServer((req, res)=>{
  console.log("The request URL is: " + req.url);
  console.log("The rquest method is: " + req.method);
  res.end("Hello World !!");
});

server.listen(3000, function(){
  console.log("Server running on 3000");
});