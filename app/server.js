const http = require("http");

const PORT = 3000;
const INSTANCE = process.env.INSTANCE || "local";

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  res.setHeader("Content-Type", "application/json");

  // Home endpoint
  if (url.pathname === "/") {
    return res.end(JSON.stringify({
      message: "Welcome to Nginx Playground!",
      instance: INSTANCE
    }));
  }

  // Health check
  if (url.pathname === "/health") {
    return res.end(JSON.stringify({
      status: "healthy",
      instance: INSTANCE
    }));
  }

  // Load balancing test
  if (url.pathname === "/api/info") {
    return res.end(JSON.stringify({
      instance: INSTANCE,
      hostname: require("os").hostname(),
      timestamp: new Date().toISOString()
    }));
  }

  // Caching test
  if (url.pathname === "/api/cacheable") {
    return res.end(JSON.stringify({
      message: "This response can be cached",
      generatedAt: new Date().toISOString(),
      instance: INSTANCE
    }));
  }

  // Rate limiting test
  if (url.pathname === "/api/limited") {
    return res.end(JSON.stringify({
      message: "You reached the rate-limited endpoint"
    }));
  }

  // Slow endpoint for testing connections
  if (url.pathname === "/api/slow") {
    return setTimeout(() => {
      res.end(JSON.stringify({
        message: "Slow response completed",
        instance: INSTANCE
      }));
    }, 5000);
  }

  // Large response for compression testing
  if (url.pathname === "/api/large") {
    return res.end(JSON.stringify({
      data: "Nginx compression test ".repeat(5000)
    }));
  }

  res.statusCode = 404;
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`${INSTANCE} running on port ${PORT}`);
});