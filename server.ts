import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // API Routes
  app.post("/api/generate-draft", async (req, res) => {
    const { templateType, title, description, sourceData } = req.body;

    if (!templateType || !sourceData) {
      return res.status(400).json({ error: "Missing templateType or sourceData" });
    }

    try {
      const systemInstruction = `You are a technical document specialist at Hanwha Aerospace (mobility systems division). 
Your task is to generate a professional, structured document draft based on user input.
Maintain a formal, technical tone. Use Hanwha Aerospace standard terminology where appropriate.
If the input is in Korean, the output should be in Korean.
Output in Markdown format with clear headings.

TEMPLATE TYPES:
1. PRD (Product Requirements Document): Focus on background, objectives, functional requirements, technical specs, and expected benefits.
2. Test Procedure: Focus on test items, environment, preparation, steps, and expected results.
3. Technical Review: Focus on current status, issue analysis, proposed solutions, and risk assessment.
4. Meeting Minutes: Focus on agenda, attendees, key discussions, decisions, and action items.

DOCUMENT REQUEST:
- Type: ${templateType}
- Title: ${title || 'Untitled Technical Document'}
- Context: ${description || 'No additional context provided'}
- Source Data: ${sourceData}

Please generate the full draft now.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: systemInstruction,
      });

      res.json({ draft: response.text });
    } catch (error: any) {
      console.error("AI Generation Error:", error);
      res.status(500).json({ error: "Failed to generate draft. Please try again." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
