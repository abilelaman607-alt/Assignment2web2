const BASE = "/api/recipes";

function getInfo(req, res) {
  res.status(200).json({
    student: "Yelaman Abil",
    group: "SE-2530",
    variant: 3,
    resource: "recipes",
    endpoints: [
      { method: "GET", path: "/", description: "API information" },
      { method: "GET", path: BASE, description: "List all recipes (optional ?difficulty=<value>)" },
      { method: "GET", path: `${BASE}/:id`, description: "Get one recipe by id" },
      { method: "POST", path: BASE, description: "Create a new recipe" },
      { method: "PUT", path: `${BASE}/:id`, description: "Replace a recipe completely" },
      { method: "PATCH", path: `${BASE}/:id`, description: "Partially update a recipe" },
      { method: "DELETE", path: `${BASE}/:id`, description: "Delete a recipe" },
    ],
  });
}

module.exports = { getInfo };
