require("dotenv").config();
const app = require("./src/app");
const loadCSV = require("./src/utils/loadData");

loadCSV();

app.listen(3000, () => {
  console.log(`Server running on port 3000`);
});