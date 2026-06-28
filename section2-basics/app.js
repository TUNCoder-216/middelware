
const express = require("express");
const myMiddleware = require("./myMiddleware");

const app = express();

app.use(myMiddleware);

app.get("/", (req, res) => {
  console.log("Route handler called second, after the middleware");
  res.send("Hello, World!");
});

app.get("/about", (req, res) => {
  res.send("About page — middleware ran here too");
});

app.listen(3000, () => {
  console.log("Section 2 running on http://localhost:3000");
  console.log("Try visiting: http://localhost:3000/");
  console.log("Try visiting: http://localhost:3000/about");
});