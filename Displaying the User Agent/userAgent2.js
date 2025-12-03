//Identify the Preferred User Agent
const http = require('http');
let fCount = 0;
let chCount = 0;
let sCount = 0;
let cCount = 0;
let uCount = 0;
 let obj = {};

const server = http.createServer(function(req,res){
  
    if (req.headers['user-agent'].includes('Firefox')){
        fCount++;
       res.end(`User Agent: Firefox \nNo of Requests received = ${fCount}`);

    } else if (req.headers['user-agent'].includes('Chrome')){
        chCount++;
        res.end(`User Agent: Chrome\nNo of Requests received = ${chCount}`);

    }else if (req.headers['user-agent'].includes('Safari')){
        sCount++;
        res.end(`User Agent: Safari\nNo of Requests received = ${sCount}`);

    } else if (req.headers['user-agent'].includes('curl')){
        cCount++;
        res.end(`User Agent: curl\nNo of Requests received = ${cCount}`);
    } else{
        uCount++;
        res.end(`User Agent: unknown\nNo of Requests received = ${uCount}`);
    }
    
    let preferred = '';
    if (fCount >=chCount && fCount >=sCount && fCount >=cCount && fCount >=uCount){
        preferred = 'Firefox';
    }
    else if (sCount >=chCount && sCount >=cCount && sCount >=uCount){
        preferred = 'Safari';
    }else if (chCount >= cCount && chCount >=uCount){
        preferred = 'Chrome';
    }else if (cCount >=uCount){
        preferred = 'curl';
    }else {
        preferred = 'unknown ';
    }
    console.log(`The preferred agent is ${preferred}`);

});

server.listen(3000,function(){
   console.log("Server running on 3000");
});