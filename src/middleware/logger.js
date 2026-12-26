function logger(req, res, next) {
  const start = Date.now();
  const path = req.originalUrl.split("?")[0];

  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(
      `[${new Date().toISOString()}] ${req.id.slice(0, 8)} ${req.method} ${path} ${res.statusCode} - ${duration}ms`,
    );
  });

  next();
}

module.exports = logger;
