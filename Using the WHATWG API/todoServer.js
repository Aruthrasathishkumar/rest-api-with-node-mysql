

//Add dependency
const http = require('http');
const {URL} = require('url'); //part1


let list = [];

// Request handler
const reqHandler = (req, res) => {

  const baseURL = 'http://'+ req.headers.host + '/' //part1
  const {pathname,searchParams} = new URL(req.url, baseURL); //part 1 
  let entries = searchParams.entries(); //part 2
  let query = Object.fromEntries(entries); //part 2  
  let {index} = query; //part 2

  let item = '';

    switch (req.method) {
        case 'POST':
            req.setEncoding('utf-8');
            req.on('data', (chunk) => {
                item += chunk;
            });
            req.on('end', () => {
                list.push(item);
                res.end('OK');
            });
            break;

        case 'GET':
            let response = '';
            list.forEach((element, index)=>{
                response += `${index+1}) ${element}\n`;
            });
            res.end(response);
            break;

        case 'DELETE':
             if (!list[index]){
                    res.end('Item not found');
            }else{
                list.splice(index,1);
                res.end('Item deleted');
            }
        break;

        case 'PUT':
            req.setEncoding('utf-8');
            req.on('data', (chunk) => {
                item += chunk;
            });
            req.on('end', () => {
                if (!list[index]) {
                   res.end('Item not found');
                } else {
                  list.splice(index, 1, item);
                  res.end('OK');
                }           
            });

            break;

        default:
            res.statusCode = 405;
            res.end('Method not allowed\n');
            break;
    }
};

// Create the server
const server = http.createServer(reqHandler);
//Server listens on port 3000
server.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});

