import http from "http";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("you just built a server in Node");
});

server.listen(3000, () =>
  console.log("server is running on http://localhost:3000")
);
