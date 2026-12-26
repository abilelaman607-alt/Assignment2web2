const recipes = require("../models/recipes.model");
const HttpError = require("../errors/HttpError");

// Express 5 passes rejected promises to the error handler, so no try/catch is needed.

function ensureFound(result) {
  if (!result) {
    throw new HttpError(404, "Recipe not found");
  }
  return result;
}

async function list(req, res) {
  const data = await recipes.findAll(req.query.difficulty);
  res.status(200).json({ count: data.length, data });
}

async function getById(req, res) {
  const data = ensureFound(await recipes.findById(req.params.id));
  res.status(200).json({ data });
}

async function create(req, res) {
  const data = await recipes.create(req.body);
  res.status(201).set("Location", `${req.baseUrl}/${data.id}`).json({ data });
}

async function replace(req, res) {
  const data = ensureFound(await recipes.replace(req.params.id, req.body));
  res.status(200).json({ data });
}

async function update(req, res) {
  const data = ensureFound(await recipes.update(req.params.id, req.body));
  res.status(200).json({ data });
}

async function remove(req, res) {
  ensureFound(await recipes.remove(req.params.id));
  res.status(204).end();
}

module.exports = { list, getById, create, replace, update, remove };
