

//Add dependency
// Add dependency
const http = require('http');
const url = require('url');
const path = require('path');

if (process.argv.length !== 3) {
    console.log(`Missing Server Port Number`);
    console.log(`Usage: node ${path.basename(process.argv[1])} [port number]`);
    return;
}

const port = parseInt(process.argv[2], 10);
if (isNaN(port) || port < 3000) {
    console.log('Port number must be greater or equal to 3000');
    return;
}

let list = [];

// Request handler
const reqHandler = (req, res) => {
  let item = '';
  let pathname = '';
  let index;
    switch (req.method) {
        case 'POST':
            req.setEncoding('utf-8');
            req.on('data', (chunk) => {
                item += chunk;
            });
            req.on('end', () => {
                list.push(item);
                console.log(list);
                res.end('OK\n');
            });
            break;

        case 'GET':
            if (list.length === 0) {
                res.end('Your To-Do list is empty. Well Done!!!\n');
            } else {
                const message = list
                    .map((item, i) => `${i + 1}) ${item}`)
                    .join('\n');
                res.end(message + '\n');
            }
            break;

        case 'DELETE':
            pathname = url.parse(req.url).pathname;
            if (pathname.length === 0 || pathname === '/') {
                res.statusCode = 400;
                res.end('Missing index for item to be deleted\n');
            } else {
                index = parseInt(pathname.slice(1), 10);
                if (isNaN(index)) {
                    res.statusCode = 400;
                    res.end('Invalid index value\n');
                } else {
                    const adjustedIndex = index - 1;
                    if (!list[adjustedIndex]) {
                        res.end('Item not found\n');
                    } else {
                        list.splice(adjustedIndex, 1);
                        res.end('OK\n');
                    }
                }
            }
            break;

        case 'PUT':
            req.setEncoding('utf-8');
            req.on('data', (chunk) => {
                item += chunk;
            });
            req.on('end', () => {
                pathname = url.parse(req.url).pathname;
                if (pathname.length === 0 || pathname === '/') {
                    res.statusCode = 400;
                    res.end('Missing index for item to be updated\n');
                } else {
                   index = parseInt(pathname.slice(1), 10);
                   if (isNaN(index)) {
                    res.statusCode = 400;
                    res.end('Invalid index value\n');
                   } else {
                     index--;
                     if (!list[index]) {
                        res.end('Item not found\n');
                      } else {
                        list.splice(index, 1, item);
                        console.log(list);
                        res.end('OK\n');
                      }
                    }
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
server.listen(port, () => {
    console.log(`The server is listening on port ${port}`);
});

//Copy the code from Part 1 here
