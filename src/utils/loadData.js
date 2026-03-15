const db = require("../db/db");
const fs = require("fs");
const csv = require("csv-parser");

function loadCSV() {

  db.run(`
    CREATE TABLE IF NOT EXISTS cars (
      model TEXT,
      year INTEGER,
      price INTEGER,
      transmission TEXT,
      mileage INTEGER,
      fuelType TEXT,
      tax INTEGER,
      mpg REAL,
      engineSize REAL
    )
  `);

  fs.createReadStream("src/data/BMW_Vehicle_Inventory.csv")
    .pipe(csv())
  .on("data", (row) => {

  if (!row.model) return;

  if (
    row.model.includes("<") ||
    row.model.includes("http") ||
    row.model.length > 40
  ) return;

  if (!row.price || isNaN(row.price)) return;

  if (!row.fuelType || row.fuelType.trim() === "") return;
  db.run(
    `INSERT INTO cars 
    (model,year,price,transmission,mileage,fuelType,tax,mpg,engineSize)
    VALUES (?,?,?,?,?,?,?,?,?)`,
    [
      row.model,
      row.year,
      row.price,
      row.transmission,
      row.mileage,
      row.fuelType,
      row.tax,
      row.mpg,
      row.engineSize
    ]
  );
})
    .on("end", () => {
      console.log("CSV imported successfully");
    });

}

module.exports = loadCSV;