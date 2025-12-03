//Displaying JSON in Postman
const http = require('http');
const {URL} = require('url');

const server = http.createServer(function(req,res){
  const baseURL = 'http://'+ req.headers.host + '/';
const parsedUrl = new URL(req.url, baseURL);
//4. 
const urlquery= parsedUrl.searchParams;
//5.
let entries = urlquery.entries();
const query = Object.fromEntries(entries);

// console.log('Parsed URL:',parsedUrl);
// console.log('URL Query:', urlquery);
// console.log('Query String Object:', query);
// console.log('Method:',req.method);

let {pathname, hostname, port}= parsedUrl;
let {method} = req;

let data = {
        pathname: pathname,
        hostname: hostname,
        port: port,
        method:method
    };
    data.query=query;
    console.log(data);
    

    res.end(JSON.stringify(data));

 
});

server.listen(8081);