// import http from "http";

// const PORT = 3000;

// const server = http.createServer((req, res) => {
//   res.writeHead(200, { "Content-Type": "text/plain" });
//   res.end("Server is live");
// });

// server.listen(PORT, () => {
//   console.log(`Server running at http://localhost:${PORT}`);
// });

import url from "url";
import http from "http";

const server = http.createServer((req, res) => {
    if (req.url === "/favicon.ico") return;
    
    const myURL = url.parse(req.url, true);
    console.log(myURL);

    switch (myURL.pathname) {
        case "/":
            res.end("Home Page");
            break;
        case "/login":
            res.end(`Hi, ${myURL.query.name}`);
            break;
        case "/products":
            res.end("products");
            break;
        case "/cart":
            res.end("cart");
            break;
        default:
            res.end("404 Not Found");
    }
});

server.listen(8000, () =>{ console.log("Server Started! on http://localhost:8000")});