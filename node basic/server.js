const http = require("http");
const fs = require("fs")
const port = 3000;

const server = http.createServer((req, res) => {
    let fileName = ""     
    switch (req.url) {
        case '/':
            fileName = "./home.html";
            break;
        case '/about':
            fileName = "./about.html";
            break;
        default:
            break;
    }
    
    if (fileName) {
        fs.readFile(fileName, (err, data) => {
            if (err) {
                console.log(err, "error in reading a file");
                res.write("<h1>File not found</h1>");
                res.end();
            } else {
                res.write(data);
                res.end();
            }
        })
    } else {
    res.write("<h1>Page not found</h1>");
    res.end();
    }
});

server.listen(port, () => {
    console.log(`server running at http://localhost:${port}`);
});
