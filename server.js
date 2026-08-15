const http = require("http");
const fs = require("fs");
const url = require("url");

const PORT = 3000;

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    const query = parsedUrl.query;
    
    if(pathname === "/" && req.method === "GET") {
        res.writeHead(200,{
            "Content-Type":"text/html"
        });
        res.end(`
            <h1>Student Data Form</h1>

            <form action="/submit" method="GET">
                <input 
                    type="text" 
                    name="name" 
                    placeholder="Enter Name"
                >

                <br><br>

                <input 
                    type="text" 
                    name="mobile" 
                    placeholder="Enter Mobile"
                >

                <br><br>

                <button type="submit">
                    Submit
                </button>

            </form>
        `);
    }

    else if(pathname === "/submit" && req.method === "GET") {
        const name = query.name;
        const mobile = query.mobile;

        if(!name || !mobile) {
            res.writeHead(400,{
                "Content-Type":"text/plain"
            });
            res.end("Name and mobile are required.");
            return;
        }
        const data = `
        Name   : ${name}
        Mobile : ${mobile}
        ----------------------
        `;

        fs.appendFile("data.txt",data,(err) => {
            if(err) {
                res.writeHead(500,{
                    "Content-Type":"text/plain"
                });
                res.end("Error while saving data.");
                return;
            }
            res.writeHead(200,{
                "Content-Type":"text/html"
            });
            res.end(`
                <h2>Data Saved Successfully!</h2>

                <p>Name: ${name}</p>
                <p>Mobile: ${mobile}</p>

                <a href="/">Go Back</a>
            `);
        });
    }
    else {
        res.writeHead(404,{
            "Content-Type":"text/plain"
        });
        res.end("404 - Page Not Found");

    }
});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`server running on port ${PORT}`);
    console.log(`Open: http://localhost:${PORT}`);
});