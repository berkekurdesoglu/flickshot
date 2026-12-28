// Oyunu yerelde açar: node araclar/sunucu.js, sonra http://localhost:8765
const http = require("http"), fs = require("fs"), path = require("path");
const kok = path.join(__dirname, "..");
const yollar = {
  "/": ["index.html", "text/html"],
  "/kartlar": ["kartlar.html", "text/html"],
  "/test.js": ["araclar/test.js", "text/javascript"],
};
http.createServer((q, r) => {
  const y = yollar[q.url.split("?")[0]];
  if (!y) { r.statusCode = 404; return r.end("Yok"); }
  r.setHeader("content-type", y[1] + "; charset=utf-8");
  r.end(fs.readFileSync(path.join(kok, y[0])));
}).listen(8765, "127.0.0.1", () => console.log("http://localhost:8765"));
