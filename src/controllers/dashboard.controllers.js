const db = require("../db/db");
const generateQuery = require("../services/geminiService");

async function generateDashboard(req, res) {
    // db.all("SELECT * FROM cars LIMIT 5", [], (err, rows) => {
    //     console.log("\nDB SAMPLE DATA:");
    //     console.log(rows);
    // });
    try {
        const { prompt } = req.body;

        console.log("\nUSER PROMPT:", prompt);

        const aiResult = await generateQuery(prompt);

        console.log("\nGENERATED SQL:");
        console.log(aiResult.sql);

        db.all(aiResult.sql, [], (err, rows) => {
            if (err) {
                console.error("\nSQL ERROR:", err);
                return res.status(500).json({ error: err.message });
            }

            console.log("\nSQL RESULT:");
            console.log(rows);

            res.json({
                chartType: aiResult.chartType,
                xAxis: aiResult.xAxis,
                yAxis: aiResult.yAxis,
                title: aiResult.title,
                insight: aiResult.insight,
                data: rows,
            });
        });
    } catch (err) {
        console.error("\nSERVER ERROR:", err);

        res.status(500).json({ error: err.message });
    }
}

module.exports = { generateDashboard };
