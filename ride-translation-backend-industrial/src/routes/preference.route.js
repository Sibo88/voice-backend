const express = require("express");
const router = express.Router();

console.log("🔥 preference.route.js LOADED");

router.post("/set", (req, res) => {
  res.json({
    message: "Preference route reached",
    body: req.body
  });
});

module.exports = router;

