const HttpError = require("../errors/HttpError");

function methodNotAllowed(allowed) {
  return (req, res) => {
    res.set("Allow", allowed);
    throw new HttpError(405, "Method not allowed");
  };
}

module.exports = methodNotAllowed;
