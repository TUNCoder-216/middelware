const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const authenticateJWT = require("./authenticateJWT");

const app = express();
app.use(express.json());

// In-memory "database" for demo purposes
const users = [];
const tasks = [];

// --- PUBLIC ROUTES ---

// Register a new user
app.post("/auth/register", async (req, res) => {
  const { email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  const user = { id: users.length + 1, email, password: hashed };
  users.push(user);

  const token = jwt.sign(
    { sub: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({ token });
});

// Login
app.post("/auth/login", async (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email);

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { sub: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({ token });
});



// Get the current user's info
app.get("/me", authenticateJWT, (req, res) => {
  res.json({ user: req.user });
});

// Get tasks for the current user
app.get("/tasks", authenticateJWT, (req, res) => {
  const myTasks = tasks.filter((t) => t.userId === req.user.sub);
  res.json({ tasks: myTasks });
});

// Create a task
app.post("/tasks", authenticateJWT, (req, res) => {
  const task = { id: tasks.length + 1, userId: req.user.sub, ...req.body };
  tasks.push(task);
  res.status(201).json({ task });
});


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || "Internal server error",
  });
});

app.listen(3000, () => console.log("Server running on port 3000"));