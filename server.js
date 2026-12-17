
const express = require("express");
const path = require("path");

const app = express();

// Server configuration
const PORT = process.env.PORT || 3000;

// Website directory
const publicDirectory = __dirname;

// Serve CSS, JavaScript, images, music, and other static files
app.use(express.static(publicDirectory));

// Homepage route
app.get("/", (req, res) => {
    res.sendFile(path.join(publicDirectory, "index.html"), (err) => {
        if (err) {
            console.error("Error loading homepage:", err.message);
            res.status(500).send("Unable to load the website.");
        }
    });
});

// Handle missing pages and files
app.use((req, res) => {
    res.status(404).send("404 - Page Not Found");
});

// Start server
const server = app.listen(PORT, () => {
    console.log("------------------------------------");
    console.log("❤️ WEBSITE FOR BABY");
    console.log("------------------------------------");
    console.log("Server Status: RUNNING");
    console.log(`Website: http://localhost:${PORT}`);
    console.log("------------------------------------");
});

// Handle server errors
server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
        console.error(`Port ${PORT} is already in use.`);
    } else {
        console.error("Server Error:", error.message);
    }
});

// Graceful shutdown
process.on("SIGINT", () => {
    console.log("\nShutting down website server...");

    server.close(() => {
        console.log("Server stopped successfully.");
        process.exit(0);
    });
});
