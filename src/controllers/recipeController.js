import express from "express";
import database from "../database/db.js";

const router = express.Router();

const renderRecipesIndex = (recipes) => {
  let recipesHtml = "";

  for (const [key, recipe] of Object.entries(recipes)) {
    recipesHtml += `<table><thead><tr><th>Id</th><th>Title</th><th>Actions</th><tr></thead>`;
    recipesHtml += `<tbody><tr><td>${recipe.id}</td><td>${recipe.title}</td><td><button hx-get="/api/recipes/edit/${recipe.id}" hx-target="#recipes">Edit</button> <button hx-delete="/api/recipes/delete/${recipe.id}" hx-target="#recipes">Delete</button></td></tr></tbody>`;
    recipesHtml += `</table>`;
  }

  return recipesHtml;
};

const renderRecipeForm = (recipe, mode = "create") => {
  return `
        <button hx-get="/api/recipes/" hx-target="#recipes">
          Back
        </button>
      <form ${mode === "edit" ? 'hx-put="/api/recipes/edit/' + recipe.id + '"' : 'hx-post="/api/recipes/new"'} hx-target="#recipes">
        <input type="text" name="title" placeholder="Title" required value="${recipe.title ?? ""}">
        <button type="submit">${mode === "edit" ? "Update" : "Create"}</button>
      </form>
      `;
};

// GET All
router.get("/", (req, res) => {
  const recipes = database.getAll();

  if (!recipes || Object.values(recipes).length === 0) {
    res.send("No recipes found");
    return;
  }

  const recipesHtml = renderRecipesIndex(recipes);

  res.send(recipesHtml);
});

// GET Create
router.get("/new", (req, res) => {
  res.send(renderRecipeForm({}));
});

// GET One
router.get("/:id", (req, res) => {});

// POST Add
router.post("/new", (req, res) => {
  const id = Object.values(database.data).length + 1;

  const recipe = {
    id: id,
    title: req.body.title,
  };

  database.set(id, recipe);

  res.send(renderRecipesIndex(database.getAll()));
});

// GET Edit
router.get("/edit/:id", (req, res) => {
  const recipe = database.get(req.params.id);

  if (!recipe) {
    res.status(404).send("Recipe not found");
    return;
  }

  res.send(renderRecipeForm(recipe, "edit"));
});

// PUT Update
router.put("/edit/:id", (req, res) => {
  const recipe = database.get(req.params.id);

  if (!recipe) {
    res.status(404).send("Recipe not found");
    return;
  }

  recipe.title = req.body.title;

  database.set(recipe.id, recipe);

  res.send(renderRecipesIndex(database.getAll()));
});

// DELETE One
router.delete("/delete/:id", (req, res) => {
  database.delete(req.params.id);

  res.send(renderRecipesIndex(database.getAll()));
});

// DELETE Batch
router.delete("/delete/batch", (req, res) => {});

export default router;
