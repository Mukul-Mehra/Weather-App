const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const apiRoutes = require("./routes/apiRoutes");
const { apiLimiter } = require("./middleware/rateLimiter");
const { notFoundHandler, errorHandler } = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 5000;
const frontendDir = path.join(__dirname, "..", "frontend");
const frontendBuildDir = path.join(frontendDir, "dist");
const frontendEntry = path.join(frontendBuildDir, "index.html");
const hasBuiltFrontend = fs.existsSync(frontendEntry);

app.use(cors());
app.use(express.json());

if (hasBuiltFrontend) {
  app.use(express.static(frontendBuildDir));
}

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Task 7 backend is running",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api", apiLimiter);
app.use("/api", apiRoutes);

app.get("/", (req, res) => {
  if (hasBuiltFrontend) {
    return res.sendFile(frontendEntry);
  }

  res.status(200).json({
    success: true,
    message: "React frontend is not built yet. Run `npm run build` in the frontend folder.",
  });
});

if (hasBuiltFrontend) {
  app.get("*", (req, res) => {
    res.sendFile(frontendEntry);
  });
}

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
