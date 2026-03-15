const express = require("express");
const router = express.Router();

const { generateDashboard } = require("../controllers/dashboard.controllers");

router.post("/generate-dashboard", generateDashboard);

module.exports = router;