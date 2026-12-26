const HttpError = require("../errors/HttpError");

// Reusable: the rules come from the model as the validator function.
function validate(validator, { partial = false } = {}) {
  return (req, res, next) => {
    const { body } = req;

    if (body === undefined || req.get("content-length") === "0") {
      throw new HttpError(400, "Request body must be a valid JSON object");
    }
    if (Array.isArray(body)) {
      throw new HttpError(400, "Request body must be a JSON object");
    }

    const { errors, data } = validator(body, { partial });
    if (errors.length > 0) {
      throw new HttpError(400, "Validation failed", errors);
    }

    req.body = data;
    next();
  };
}

module.exports = validate;
