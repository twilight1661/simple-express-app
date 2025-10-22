const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Route
app.get("/", (req, res) => {
  res.send("✅ Hello from your Express App! Deployed successfully.");
});

// Example route using environment variable
app.get("/api", (req, res) => {
  const apiKey = process.env.API_KEY || "No API key set";
  res.json({ message: "Your API key is:", apiKey });
});

// Start server
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
