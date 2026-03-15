const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function generateQuery(userPrompt) {
  const model = genAI.getGenerativeModel({
    model: "gemini-3-flash-preview",
  });

  const prompt = `
You are a data analyst generating SQLite queries for a dashboard.

Database schema:

cars(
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

Rules:

1. Only generate SELECT queries.
2. The query MUST include aggregation and GROUP BY because results are used for charts.
3. Always alias aggregated columns using AS.
   Example: AVG(price) AS avg_price
4. Ignore invalid data:
   - Exclude NULL values
   - Exclude empty strings ""
5. Never use DELETE, UPDATE, INSERT, DROP, or ALTER.
6. Do not use LIMIT because charts need full grouped data.
7. Use meaningful column aliases for chart labels.
8. Always ORDER BY the aggregated value descending unless the xAxis is year.

Return ONLY valid JSON in this format:

{
 "sql": "SQL_QUERY",
 "chartType": "bar | line | pie",
 "xAxis": "column_name",
 "yAxis": "column_name"
 "title": "Short dashboard title",
 "insight": "One sentence explaining what the chart shows"
}

Chart selection rules:

- Use "bar" for category comparisons (model, fuelType, transmission)
- Use "line" for trends over time (year)
- Use "pie" for distributions (counts by category)

User request:
"${userPrompt}"

`;

  const result = await model.generateContent(prompt);

  const text = result.response.text();

  console.log("\n========== GEMINI RAW RESPONSE ==========");
  console.log(text);

  const clean = text.replace(/```json|```/g, "").trim();

  const parsed = JSON.parse(clean);

  if (!parsed.sql.toLowerCase().startsWith("select")) {
    throw new Error("Only SELECT queries allowed");
  }
  console.log("\n========== PARSED GEMINI JSON ==========");
  console.log(parsed);
  return parsed;
}

module.exports = generateQuery;
