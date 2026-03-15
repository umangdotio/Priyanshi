const express = require("express");
const cors = require("cors");
const dashboardRoutes = require("./routes/dashboard.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Dashboard API running");
});


app.use("/api", dashboardRoutes);

module.exports = app;