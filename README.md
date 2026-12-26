# Assignment 2 — Recipes API with Express (MVC)

- **Student:** Yelaman Abil
- **Group:** SE-2530
- **Student ID:** 254383 (last digit: `3`)
- **Variant:** 3 — Recipes (`/api/recipes`)

## Install and run

Requires Node.js 22+.

```bash
npm install
npm start       # node src/server.js
npm run dev     # auto-reload
```

The port is `process.env.PORT`, or 3000.

## Endpoints

| Method | Path | Success | Errors |
|---|---|---|---|
| GET | `/` | 200, API info | |
| GET | `/api/recipes` (`?difficulty=easy`) | 200, list | |
| GET | `/api/recipes/:id` | 200 | 404 |
| POST | `/api/recipes` | 201 + `Location` | 400 |
| PUT | `/api/recipes/:id` | 200 | 400, 404 |
| PATCH | `/api/recipes/:id` | 200 | 400, 404 |
| DELETE | `/api/recipes/:id` | 204 | 404 |

An unsupported method returns 405 with `Allow`; an unknown path returns 404.

## Architecture

A request first gets an ID, is registered by the logger and has its JSON body parsed by `express.json()`. The router matches the method and path and, for POST, PUT and PATCH, runs the validation middleware with the rules from the model. The controller reads `req`, calls the model and sends the JSON response with a status code. The model is the only layer that reads and writes `data/recipes.json`. Any thrown or rejected error goes to the single error handler, which is registered last.

## What Express replaced

1. Manual path matching with `if` blocks and a regular expression → `express.Router()`.
2. Extracting and decoding the id from the URL → `req.params.id`.
3. Reading the request stream and calling `JSON.parse` (`parseBody`) → `express.json()`.
4. `new URL()` and `searchParams` → `req.query`.
5. The `sendJson` helper with `writeHead`, `Content-Type` and `Content-Length` → `res.status().json()`.
6. One big `try/catch` in the server → Express 5 forwards async errors to the error handler.

## AI usage statement

Gemini was used in Assignment 1 for the project structure, boilerplate, Postman collection and README. Claude (Anthropic) was used in Assignment 2 to rewrite that code with Express in an MVC structure, write the middleware, README and Postman collection, and test the endpoints.
