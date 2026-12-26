const express = require("express");
const requestId = require("./middleware/requestId");
const logger = require("./middleware/logger");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");
const infoRouter = require("./routes/info.routes");
const recipesRouter = require("./routes/recipes.routes");

const app = express();

app.use(requestId);
app.use(logger);
// Parse every body as JSON, even without a Content-Type header (as in Assignment 1).
app.use(express.json({ limit: "1mb", type: () => true }));

app.use("/", infoRouter);
app.use("/api/recipes", recipesRouter);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
