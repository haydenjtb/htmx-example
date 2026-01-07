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
