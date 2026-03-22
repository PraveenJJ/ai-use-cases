import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { researchCompany } from "./agent.js";
import { exportToMarkdown } from "./exporter.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Main research endpoint
app.post("/api/research", async (req, res) => {
  const { companyName, description } = req.body;

  if (!companyName || companyName.trim().length === 0) {
    return res.status(400).json({ error: "Company name is required" });
  }

  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({
      error: "GEMINI_API_KEY is not configured. Please add it to your .env file.",
    });
  }

  console.log(`\n🔍 Researching: ${companyName.trim()}...`);
  const startTime = Date.now();

  try {
    const result = await researchCompany(companyName.trim(), description?.trim());

    if (!result.success) {
      console.error("❌ Research failed:", result.error);
      return res.status(500).json({
        error: result.error,
        rawResponse: result.rawResponse,
      });
    }

    // Export to markdown
    const { fileName, filePath } = exportToMarkdown(result.data);
    const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
    console.log(`✅ Research complete in ${elapsed}s → ${fileName}`);

    res.json({
      success: true,
      data: result.data,
      report: {
        fileName,
        filePath,
      },
      meta: {
        researchDuration: `${elapsed}s`,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("❌ Server error:", error);
    res.status(500).json({
      error: "An unexpected error occurred during research",
      details: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`\n🚀 Company Research Server running on http://localhost:${PORT}`);
  console.log(`   API endpoint: POST http://localhost:${PORT}/api/research`);
  console.log(
    `   API key: ${process.env.GEMINI_API_KEY ? "✅ Configured" : "❌ Missing — add GEMINI_API_KEY to .env"}\n`
  );
});
