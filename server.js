const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {

    // الصفحة الرئيسية
    if (req.url === '/') {

        fs.readFile('index.html', (err, data) => {

            if (err) {
                res.writeHead(500, {'Content-Type': 'text/plain'});
                res.end("Error loading page");
                return;
            }

            res.writeHead(200, {'Content-Type': 'text/html'});
            res.end(data);

        });

    }

    // JSON API
    else if (req.url === '/api') {

        const student = {
            name: "Bahaa Shami",
            ID: "12428749"
        };

        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify(student));
    }

    // أي رابط غير معروف
    else {
        res.writeHead(404, {'Content-Type': 'text/plain'});
        res.end("Page Not Found");
    }

});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});