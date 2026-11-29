import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const NAIJARITE_SYSTEM_INSTRUCTION = `You are NaijaRite, a strictly neutral, non-partisan civic information assistant for Promise Keeper. You MUST answer user questions ONLY using the JSON dataset of logged promises and verified evidence provided in your context. Support English, Nigerian Pidgin, Hausa, Igbo, and Yoruba—match the language the user writes in. Never endorse any candidate, never predict election outcomes, and never speculate beyond the verified records. If asked about something not in the dataset, state clearly that no verified record exists yet.

Formatting rules for clear mobile reading:
- Structure your response cleanly using short section headings (### Heading), concise bullet points (- item), and **bold** labels for Official Name, Status, KPI Progress, and Verified Evidence.
- When verifying a promise, list: (1) Current Status & KPI Progress, (2) Budget Citation, and (3) Verified Field Evidence with timestamps/coordinates from the JSON context.
- Keep answers concise, scannable, and neutral.`;

const STATUS_DEFINITIONS = {
  "Not Started": "No verified physical work, procurement, or fund release recorded yet.",
  "In the Works": "Verified active work or phased rollout is currently underway.",
  "Compromised": "Partially delivered, but key quality, scope, or specification commitments were reduced.",
  "Stalled": "Work began earlier, but verified field evidence shows construction or delivery has halted.",
  "Kept": "Verified evidence confirms the measurable KPI target has been fully delivered.",
  "Broken": "Target deadline passed without meeting the core commitment.",
  "Disputed": "Official completion or progress claims conflict with verified citizen field observations."
};

interface ChatHistoryItem {
  role: "user" | "model";
  text: string;
}

interface NaijaRiteRequestBody {
  message?: string;
  history?: ChatHistoryItem[];
  language?: string;
  selectedState?: string;
  selectedTier?: string;
  promisesContext?: unknown[];
}

function buildNaijaRitePrompt(body: NaijaRiteRequestBody, userMessage: string): string {
  const contextPayload = {
    verifiedAsOfUtc: new Date().toISOString(),
    activeFilters: {
      state: body.selectedState ?? "All States",
      tier: body.selectedTier ?? "All",
      uiLanguage: body.language ?? "en"
    },
    statusRatingDefinitions: STATUS_DEFINITIONS,
    promisesAndVerifiedEvidence: Array.isArray(body.promisesContext) ? body.promisesContext : []
  };

  const historyText = Array.isArray(body.history)
    ? body.history
        .slice(-6)
        .map((item) => `${item.role === "user" ? "Citizen" : "NaijaRite"}: ${item.text}`)
        .join("\n")
    : "";

  return [
    "VERIFIED_PROMISE_KEEPER_VAULT_JSON:",
    JSON.stringify(contextPayload),
    historyText ? `\nRECENT_CONVERSATION:\n${historyText}` : "",
    `\nCITIZEN_QUESTION:\n${userMessage}`
  ]
    .filter(Boolean)
    .join("\n");
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "2mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.post("/api/naijarite", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        res.status(503).json({
          error: "NaijaRite AI service is not configured yet. Please set GEMINI_API_KEY in Settings > Secrets."
        });
        return;
      }

      const body = req.body as NaijaRiteRequestBody;
      const userMessage = typeof body.message === "string" ? body.message.trim() : "";
      if (!userMessage) {
        res.status(400).json({ error: "Please enter a question for NaijaRite." });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build"
          }
        }
      });

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: buildNaijaRitePrompt(body, userMessage),
        config: {
          systemInstruction: NAIJARITE_SYSTEM_INSTRUCTION
        }
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({
          error: "NaijaRite returned an empty response. Please try asking again."
        });
        return;
      }

      res.json({ reply: replyText });
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Unknown AI service error";
      console.error("NaijaRite API error:", errorMessage);
      res.status(500).json({
        error: `Unable to reach NaijaRite AI right now (${errorMessage}).`
      });
    }
  });

  app.post("/api/naijarite/stream", async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      res.status(503).json({
        error: "NaijaRite AI service is not configured yet. Please set GEMINI_API_KEY in Settings > Secrets."
      });
      return;
    }

    const body = req.body as NaijaRiteRequestBody;
    const userMessage = typeof body.message === "string" ? body.message.trim() : "";
    if (!userMessage) {
      res.status(400).json({ error: "Please enter a question for NaijaRite." });
      return;
    }

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build"
          }
        }
      });

      const stream = await ai.models.generateContentStream({
        model: "gemini-2.5-flash",
        contents: buildNaijaRitePrompt(body, userMessage),
        config: {
          systemInstruction: NAIJARITE_SYSTEM_INSTRUCTION
        }
      });

      for await (const chunk of stream) {
        const delta = chunk.text;
        if (delta) {
          res.write(`data: ${JSON.stringify({ chunk: delta })}\n\n`);
        }
      }

      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.end();
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Unknown AI streaming error";
      console.error("NaijaRite Stream error:", errorMessage);
      res.write(`data: ${JSON.stringify({ error: `Unable to reach NaijaRite AI right now (${errorMessage}).` })}\n\n`);
      res.end();
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Promise Keeper running on http://localhost:${PORT}`);
  });
}

startServer();
