
const http = require("http");
const fs = require("fs");
const path = require("path");
const { execFile } = require("child_process");

const PORT = 3000;
const base = __dirname;
const publicDir = path.join(base, "public");
const executable = path.join(base, "backend", "demux.exe");

const mime = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "application/javascript"
};

const server = http.createServer((req, res) => {

    if (req.method === "POST" && req.url === "/api/demux") {
        let body = "";

        req.on("data", chunk => body += chunk);

        req.on("end", () => {
            try {
                const data = JSON.parse(body);
                const { d, s1, s0 } = data;

                const valid = [d, s1, s0].every(
                    value => value === 0 || value === 1
                );

                if (!valid) {
                    res.writeHead(400);
                    return res.end(JSON.stringify({
                        error: "Invalid input"
                    }));
                }

                execFile(executable,
                    [String(d), String(s1), String(s0)],
                    (error, stdout) => {

                        if (error) {
                            res.writeHead(500);
                            return res.end(JSON.stringify({
                                error: "C program error"
                            }));
                        }

                        res.writeHead(200, {
                            "Content-Type": "application/json"
                        });

                        res.end(stdout);
                    }
                );

            } catch {
                res.writeHead(400);
                res.end(JSON.stringify({
                    error: "Invalid request"
                }));
            }
        });

        return;
    }

    if (req.method !== "GET") {
        res.writeHead(405);
        return res.end("Method not allowed");
    }

    const requested = req.url === "/"
        ? "index.html"
        : decodeURIComponent(req.url.slice(1));

    const file = path.resolve(publicDir, requested);

    if (!file.startsWith(publicDir + path.sep)) {
        res.writeHead(403);
        return res.end("Forbidden");
    }

    fs.readFile(file, (err, content) => {
        if (err) {
            res.writeHead(404);
            return res.end("File not found");
        }

        res.writeHead(200, {
            "Content-Type":
                mime[path.extname(file)] || "text/plain"
        });

        res.end(content);
    });
});

server.listen(PORT, () => {
    console.log(`Website: http://localhost:${PORT}`);
});
