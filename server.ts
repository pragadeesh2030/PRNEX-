import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini SDK with telemetry header
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });

  // API endpoint for project scoping
  app.post("/api/scope-project", async (req, res) => {
    try {
      const { idea, projectType, complexity } = req.body;

      if (!idea) {
        return res.status(400).json({ error: "Please provide a project idea." });
      }

      const prompt = `Act as an Elite Tech Lead and Academic Coach at PR NEX+. 
      Analyze the following project idea and create a premium, comprehensive project blueprint.
      
      Project Idea: "${idea}"
      Target Audience/Type: ${projectType || "General / Final Year Student"}
      Complexity Tier: ${complexity || "Intermediate"}
      
      Detail the tech stack, a step-by-step modular architecture, and list critical Viva Voce (oral examination) questions that an external examiner would ask about this project, along with professional, direct answers. Make the advice highly practical, actionable, and modern.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are the Chief Software Architect at PR NEX+. You craft elegant, production-ready, zero-lag architectures and write high-grade, line-by-line descriptions.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              projectName: {
                type: Type.STRING,
                description: "A sleek, professional, literal title for the project."
              },
              summary: {
                type: Type.STRING,
                description: "A summary of what this project accomplishes and its unique value proposition."
              },
              techStack: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "A list of modern technologies recommended (Frontend, Backend, Database, Cloud)."
              },
              architecture: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    phase: { type: Type.STRING, description: "E.g., Phase 1: Database Setup, Phase 2: Frontend Layout" },
                    description: { type: Type.STRING, description: "Detailed line-by-line tasks for this phase." }
                  },
                  required: ["phase", "description"]
                },
                description: "A sequential, phase-by-phase implementation plan."
              },
              vivaQuestions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    question: { type: Type.STRING, description: "An examiner's typical technical question." },
                    answer: { type: Type.STRING, description: "The precise, high-scoring response a student should give." }
                  },
                  required: ["question", "answer"]
                },
                description: "Top 4-5 Viva voice interview questions and answers tailored to this specific system."
              }
            },
            required: ["projectName", "summary", "techStack", "architecture", "vivaQuestions"]
          }
        }
      });

      const text = response.text;
      if (!text) {
        throw new Error("Empty response from Gemini API");
      }

      const parsedData = JSON.parse(text.trim());
      return res.json(parsedData);
    } catch (error: any) {
      console.error("Gemini Scoping Error:", error);
      return res.status(500).json({
        error: "Failed to generate project blueprint. Please try again.",
        details: error.message
      });
    }
  });

  // Setup Vite Dev Server / Static Assets
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PR NEX+ server listening on port ${PORT}`);
  });
}

startServer();
