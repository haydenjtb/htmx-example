import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import recipeController from "./controllers/recipeController.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/index.html"));
});

app.get("/button", (req, res) => {
  res.send("This works!");
});

app.get("/swap-select", (req, res) => {
  res.send(
    `<div id="full-content"><div id="select">Only this got selected!</div><div id="not-selected">This was not selected</div></div>`,
  );
});

app.get("/button-oob", (req, res) => {
  res.send(
    `<div id="button-oob" hx-swap-oob="true">This was swapped directly!</div>This works!`,
  );
});

app.get("/button-oob2", (req, res) => {
  res.send(
    `<div id="button-oob2" hx-swap-oob="true">This was swapped directly!<div id="reserved" hx-preserve></div></div>This works!`,
  );
});
app.get("/button-long", (req, res) => {
  setTimeout(() => {
    res.send("This works! " + new Date().toTimeString());
  }, 2000);
});

app.get("/loaded", (req, res) => {
  res.send("This one changed on load!");
});

app.get("/hello", (req, res) => {
  res.send(
    `<hgroup>
      <h1>Welcome to HTMX!</h1>
      <p>This is an example and test of HTMX's capabilities.</p>
    </hgroup>`,
  );
});

app.use("/api/recipes", recipeController);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
