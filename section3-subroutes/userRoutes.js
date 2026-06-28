const express = require("express");
const router = express.Router();

function userMiddleware(req, res, next) {
  console.log("User middleware executed");
  next();
}

// Apply to all /user/* sub-routes
router.use(userMiddleware);

router.get("/", (req, res) => {
  res.send("User home — middleware ran");
});

router.get("/profile", (req, res) => {
  res.send("User profile — middleware ran");
});

module.exports = router;