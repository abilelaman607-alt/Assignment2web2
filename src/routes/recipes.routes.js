const express = require("express");
const controller = require("../controllers/recipes.controller");
const { validateRecipe } = require("../models/recipes.model");
const validate = require("../middleware/validate");
const methodNotAllowed = require("../middleware/methodNotAllowed");

const router = express.Router();
const validateFull = validate(validateRecipe);
const validatePartial = validate(validateRecipe, { partial: true });

router
  .route("/")
  .get(controller.list)
  .post(validateFull, controller.create)
  .all(methodNotAllowed("GET, POST"));

router
  .route("/:id")
  .get(controller.getById)
  .put(validateFull, controller.replace)
  .patch(validatePartial, controller.update)
  .delete(controller.remove)
  .all(methodNotAllowed("GET, PUT, PATCH, DELETE"));

module.exports = router;
