const HttpError = require("../errors/HttpError");

// Turns known client errors into HttpError; returns null for unexpected errors.
function toClientError(err) {
  if (err instanceof HttpError) return err;
  if (err.type === "entity.parse.failed") return new HttpError(400, "Invalid JSON in request body");
  if (err.type === "entity.too.large") return new HttpError(400, "Request body is too large (max 1 MB)");
  if (err instanceof URIError) return new HttpError(400, "Invalid resource ID encoding");
  return null;
}

// Express recognises an error handler by its four arguments.
function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  const clientError = toClientError(err);
  if (!clientError) {
    console.error(`[${req.id}] Unhandled error:`, err);
    return res.status(500).json({
      error: { status: 500, message: "Internal server error", requestId: req.id },
    });
  }

  const { status, message, details } = clientError;
  res.status(status).json({ error: { status, message, details } });
}

module.exports = errorHandler;
