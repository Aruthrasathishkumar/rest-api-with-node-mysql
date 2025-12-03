//Identifying the User Agent
const http = require('http');
const server = http.createServer(function(req,res){
  let userAgent;
  if (req.headers['user-agent'].includes('Firefox')){
        userAgent = `Firefox`
    } else if (req.headers['user-agent'].includes('Chrome')){
         userAgent = `Chrome`;
    }else if (req.headers['user-agent'].includes('Safari')){
        userAgent =  `Safari`;
    } else if (req.headers['user-agent'].includes('curl')){
        userAgent = `curl`;
    } else{
        userAgent = `Unknown agent`;
    }
    res.end(`User Agent: ${userAgent} \n`);
});
server.listen(3000,function(){
    console.log("Server running on 3000");
});