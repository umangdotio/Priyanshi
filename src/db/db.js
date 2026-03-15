const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./src/db/cars.db", (err) => {
  if (err) {
    console.error("DB connection error:", err);
  } else {
    console.log("SQLite connected");
  }
});

module.exports = db;