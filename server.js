
// Local web server for Prim's Academy.
// No external packages are required.

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PORT = 3000;
const HOST = "127.0.0.1";

// Only application files are served.
// Project documentation and Git files remain private.
const allowedFiles = new Set([
    "index.html",
    "style.css",
    "app.js",
    "priorityQueue.js",
    "prim.js",
    "graph.js",
    "lessons.js",
    "treeUtils.js"
]);

const contentTypes = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png"
};

const server = http.createServer((req, res) => {

    if (req.method !== "GET" && req.method !== "HEAD") {
        res.writeHead(405);
        res.end("Method not allowed.");
        return;
    }

    let pathname;

    try {
        pathname = new URL(
            req.url,
            `http://${HOST}:${PORT}`
        ).pathname;
    } catch {
        res.writeHead(400);
        res.end("Invalid request.");
        return;
    }

    const filename =
        pathname === "/"
            ? "index.html"
            : pathname.slice(1);

    if (!allowedFiles.has(filename)) {
        res.writeHead(404);
        res.end("File not found.");
        return;
    }

    const filePath = path.join(__dirname, filename);

    const extension = path.extname(filename);

    fs.readFile(filePath, (error, data) => {

        if (error) {
            res.writeHead(
                error.code === "ENOENT" ? 404 : 500
            );

            res.end("Unable to load the requested file.");
            return;
        }

        res.writeHead(200, {
            "Content-Type":
                contentTypes[extension] ||
                "application/octet-stream",

            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff"
        });

        res.end(req.method === "HEAD" ? undefined : data);
    });
});

server.on("error", error => {
    console.error("Server error:", error.message);
    process.exitCode = 1;
});

server.listen(PORT, HOST, () => {
    console.log("");
    console.log("====================================");
    console.log("       PRIM'S ACADEMY");
    console.log("====================================");
    console.log("");
    console.log(`Open http://${HOST}:${PORT}`);
    console.log("");
    console.log("Press Ctrl+C to stop the server.");
});