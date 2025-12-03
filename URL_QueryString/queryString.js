// Using Postman in Codio
const http = require('http');
const {URL} = require('url');
const server = http.createServer(function(req, res) {

  const baseURL = 'http://' + req.headers.host + '/';
  const parsedUrl = new URL(req.url, baseURL); 
  const urlquery = parsedUrl.searchParams;
  let entries = urlquery.entries();
  const query = Object.fromEntries(entries);
  
  console.log('Parsed URL:', parsedUrl);
  console.log('URL Query:', urlquery);
  console.log('Query String Object:', query);
  console.log('Method:', req.method);
  res.end('Hello World');
});
server.listen(8081);