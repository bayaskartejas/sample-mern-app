const express = require("express")
const cors = require("cors")
const pool = require('./db/pool')
const os = require("os")
const app = express()
app.use(cors());

app.get("/", (req, res) => {
    res.send("Welcome")
})

app.get("/health", (req, res) => {
        res.status(200).json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        hostname: os.hostname(),
        platform: os.platform(),
        memoryUsage: process.memoryUsage(),
        nodeVersion: process.version
    });
})

app.get("/students", async (req, res) => {
    const sql = 'SELECT * FROM students'
    try {
        const data = await pool.query(sql)
        const [students] = data
        console.log(students);
        res.send(students)
    } catch (error) {
        console.log(error)
        res.send(error)
    }
})

app.listen(5000, () => {
    console.log("Server running on PORT 5000");
})