const crypto = require("node:crypto");
const fs = require("node:fs/promises");
const path = require("node:path");

const DATA_FILE = path.join(__dirname, "..", "..", "data", "recipes.json");
const DIFFICULTIES = ["easy", "medium", "hard"];

// ---------- data access ----------

async function readAll() {
  let content;
  try {
    content = await fs.readFile(DATA_FILE, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
  const records = JSON.parse(content.trim() || "[]");
  if (!Array.isArray(records)) {
    throw new Error("Data file must contain a JSON array");
  }
  return records;
}

async function writeAll(records) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, `${JSON.stringify(records, null, 2)}\n`, "utf8");
}

// ---------- operations ----------

async function findAll(difficulty) {
  const records = await readAll();
  const target = String(difficulty ?? "").trim().toLowerCase();
  if (!target) return records;
  return records.filter((item) => item.difficulty?.toLowerCase() === target);
}

async function findById(id) {
  const records = await readAll();
  return records.find((item) => item.id === id) ?? null;
}

async function create(data) {
  const now = new Date().toISOString();
  const recipe = { id: crypto.randomUUID(), ...data, createdAt: now, updatedAt: now };
  const records = await readAll();
  records.push(recipe);
  await writeAll(records);
  return recipe;
}

// Finds a record, builds its new version and saves it. Returns null if not found.
async function save(id, buildNext) {
  const records = await readAll();
  const index = records.findIndex((item) => item.id === id);
  if (index === -1) return null;

  const existing = records[index];
  records[index] = {
    ...buildNext(existing),
    id: existing.id,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };
  await writeAll(records);
  return records[index];
}

function replace(id, data) {
  return save(id, () => ({ id, ...data }));
}

function update(id, changes) {
  return save(id, (existing) => ({ ...existing, ...changes }));
}

async function remove(id) {
  const records = await readAll();
  const remaining = records.filter((item) => item.id !== id);
  if (remaining.length === records.length) return false;
  await writeAll(remaining);
  return true;
}

// ---------- validation rules ----------

function validateRecipe(payload, { partial = false } = {}) {
  const errors = [];
  const data = {};
  const shouldCheck = (field) => !partial || Object.hasOwn(payload, field);

  if (shouldCheck("name")) {
    const { name } = payload;
    if (name === undefined || name === null || (typeof name === "string" && !name.trim())) {
      errors.push("name is required");
    } else if (typeof name !== "string") {
      errors.push("name must be a string");
    } else {
      data.name = name.trim();
    }
  }

  // cuisine is optional
  if (Object.hasOwn(payload, "cuisine")) {
    if (typeof payload.cuisine !== "string") {
      errors.push("cuisine must be a string");
    } else {
      data.cuisine = payload.cuisine.trim();
    }
  }

  if (shouldCheck("difficulty")) {
    const { difficulty } = payload;
    if (difficulty === undefined || difficulty === null || difficulty === "") {
      errors.push("difficulty is required");
    } else if (!DIFFICULTIES.includes(difficulty)) {
      errors.push(`difficulty must be one of: ${DIFFICULTIES.join(", ")}`);
    } else {
      data.difficulty = difficulty;
    }
  }

  if (shouldCheck("cookingTime")) {
    const { cookingTime } = payload;
    if (cookingTime === undefined || cookingTime === null) {
      errors.push("cookingTime is required");
    } else if (!Number.isInteger(cookingTime) || cookingTime <= 0) {
      errors.push("cookingTime must be a positive integer (minutes)");
    } else {
      data.cookingTime = cookingTime;
    }
  }

  return { errors, data };
}

module.exports = { findAll, findById, create, replace, update, remove, validateRecipe };
