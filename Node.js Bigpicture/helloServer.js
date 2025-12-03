//Nodejs Basic Server

//Step 1: Add dependency
const http = require("http");

//Steps 2 & 3: Create the server object and define the request handler function
const server = http.createServer(function (req, res){
  res.end ("Well Done!\n");
});

//Step 4: Bind the Server to a Listening Port
server.listen(3000);
