
const http = require('http');
const {URL} = require('url');

const requestHandler = (req, res) => {
  // We'll parse the URL here
  const baseURL = `http://${req.headers.host}/`;
// Destructure to extract parts we need
  const { pathname, searchParams } = new URL(req.url,baseURL);
  const {method} = req;
  
  // Convert searchParams to a plain object
  const entries = searchParams.entries();
  const query = Object.fromEntries(entries);
  
  // Create our response object
  const responseObject = {
    method,
    pathname,
    query
  };
  
  // Send the response
  
  res.end(JSON.stringify(responseObject));
}

const server = http.createServer(requestHandler);

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});