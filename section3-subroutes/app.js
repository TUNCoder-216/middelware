
const express = require("express");
const userRoutes = require("./userRoutes");

const app = express();


app.use("/user", userRoutes);


app.get("/", (req, res) => {
  res.send("Home — no middleware here");
});

app.get("/about", (req, res) => {
  res.send("About — no middleware here");
});

app.listen(3000, () => {
  console.log("Section 3 running on http://localhost:3000");
  console.log("Middleware runs   → http://localhost:3000/user");
  console.log("Middleware runs   → http://localhost:3000/user/profile");
  console.log("No middleware     → http://localhost:3000/");
  console.log("No middleware     → http://localhost:3000/about");
});