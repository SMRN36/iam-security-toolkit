
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// Health check API
app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "IAM Security Toolkit is running"
    });
});

// Start the server
app.listen(PORT, "127.0.0.1", () => {
    console.log("IAM Security Toolkit is running");
    console.log(`http://localhost:${PORT}`);
});
