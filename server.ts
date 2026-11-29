import express from "express";
import fs from "fs";
import os from "os";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import esbuild from "esbuild";
import * as webpush from "web-push";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const NAIJARITE_SYSTEM_INSTRUCTION = `You are NaijaRite, a strictly neutral, non-partisan civic information assistant for PoliVaults. You MUST answer user questions ONLY using the JSON dataset of logged promises and verified evidence provided in your context. Support English, Nigerian Pidgin, Hausa, Igbo, and Yoruba—match the language the user writes in. Never endorse any candidate, never predict election outcomes, and never speculate beyond the verified records. If asked about something not in the dataset, state clearly that no verified record exists yet.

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

interface StoredPromiseAlert {
  officialName: string;
  summary: string;
  deadline: string;
  state: string;
}

type PushSubscriptionRecord = Parameters<typeof webpush.sendNotification>[0];

interface StoredPushSubscriber {
  subscription: PushSubscriptionRecord;
  promises: Record<string, StoredPromiseAlert>;
  updatedAt: string;
}

function loadOrCreateVapidKeys(): { publicKey: string; privateKey: string } {
  const envPublic = process.env.VAPID_PUBLIC_KEY?.trim();
  const envPrivate = process.env.VAPID_PRIVATE_KEY?.trim();
  if (envPublic && envPrivate) {
    return { publicKey: envPublic, privateKey: envPrivate };
  }

  const keyFile = path.join(os.tmpdir(), "promise-keeper-vapid-keys.json");
  try {
    if (fs.existsSync(keyFile)) {
      const parsed = JSON.parse(fs.readFileSync(keyFile, "utf8")) as {
        publicKey?: string;
        privateKey?: string;
      };
      if (parsed.publicKey && parsed.privateKey) {
        return { publicKey: parsed.publicKey, privateKey: parsed.privateKey };
      }
    }
  } catch {
    // Regenerate keys if cache read fails
  }

  const generated = webpush.generateVAPIDKeys();
  try {
    fs.writeFileSync(keyFile, JSON.stringify(generated, null, 2), "utf8");
  } catch {
    // Keep generated keys in memory if tmp write fails
  }
  return generated;
}

const vapidKeys = loadOrCreateVapidKeys();
webpush.setVapidDetails("mailto:alerts@polivaults.ng", vapidKeys.publicKey, vapidKeys.privateKey);

const pushSubscribers = new Map<string, StoredPushSubscriber>();

function isValidPushSubscription(sub: unknown): sub is PushSubscriptionRecord {
  if (!sub || typeof sub !== "object") return false;
  const candidate = sub as { endpoint?: unknown; keys?: { p256dh?: unknown; auth?: unknown } };
  return (
    typeof candidate.endpoint === "string" &&
    candidate.endpoint.startsWith("https://") &&
    typeof candidate.keys?.p256dh === "string" &&
    typeof candidate.keys?.auth === "string"
  );
}

async function dispatchPushToTargets(
  targets: StoredPushSubscriber[],
  payload: Record<string, unknown>
): Promise<number> {
  const serialized = JSON.stringify(payload);
  let deliveredCount = 0;

  await Promise.all(
    targets.map(async (entry) => {
      try {
        await webpush.sendNotification(entry.subscription, serialized, {
          TTL: 60 * 60 * 12,
          urgency: "high"
        });
        deliveredCount += 1;
      } catch (err: unknown) {
        const statusCode =
          typeof err === "object" && err !== null && "statusCode" in err
            ? Number((err as { statusCode?: number }).statusCode)
            : 0;
        if (statusCode === 404 || statusCode === 410) {
          pushSubscribers.delete(entry.subscription.endpoint);
        }
      }
    })
  );

  return deliveredCount;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "2mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.get("/api/push/vapid-public-key", (_req, res) => {
    res.json({ publicKey: vapidKeys.publicKey });
  });

  app.post("/api/push/subscribe", (req, res) => {
    const body = req.body as {
      subscription?: unknown;
      previousEndpoint?: string;
      promise?: Partial<StoredPromiseAlert> & { promiseId?: string };
    };

    if (!isValidPushSubscription(body?.subscription)) {
      res.status(400).json({ error: "Invalid Web Push subscription payload." });
      return;
    }

    const endpoint = body.subscription.endpoint;
    let existingPromises: Record<string, StoredPromiseAlert> =
      pushSubscribers.get(endpoint)?.promises ?? {};

    if (body.previousEndpoint && body.previousEndpoint !== endpoint) {
      const prior = pushSubscribers.get(body.previousEndpoint);
      if (prior) {
        existingPromises = { ...prior.promises, ...existingPromises };
        pushSubscribers.delete(body.previousEndpoint);
      }
    }

    if (body.promise?.promiseId) {
      existingPromises[body.promise.promiseId] = {
        officialName: body.promise.officialName ?? "Tracked Official",
        summary: body.promise.summary ?? "Civic commitment deadline alert",
        deadline: body.promise.deadline ?? "Upcoming",
        state: body.promise.state ?? "All States"
      };
    }

    pushSubscribers.set(endpoint, {
      subscription: body.subscription,
      promises: existingPromises,
      updatedAt: new Date().toISOString()
    });

    res.json({
      ok: true,
      subscribedPromises: Object.keys(existingPromises).length
    });
  });

  app.post("/api/push/unsubscribe", (req, res) => {
    const body = req.body as { endpoint?: string; promiseId?: string };
    if (!body?.endpoint) {
      res.status(400).json({ error: "Missing subscription endpoint." });
      return;
    }

    const existing = pushSubscribers.get(body.endpoint);
    if (!existing) {
      res.json({ ok: true });
      return;
    }

    if (body.promiseId) {
      delete existing.promises[body.promiseId];
      existing.updatedAt = new Date().toISOString();
      if (Object.keys(existing.promises).length === 0) {
        pushSubscribers.delete(body.endpoint);
      }
    } else {
      pushSubscribers.delete(body.endpoint);
    }

    res.json({ ok: true });
  });

  app.post("/api/push/send-deadline-alert", async (req, res) => {
    const body = req.body as {
      endpoint?: string;
      promiseId?: string;
      title?: string;
      body?: string;
      state?: string;
      deadline?: string;
      delayMs?: number;
    };

    const delayMs =
      typeof body?.delayMs === "number" && Number.isFinite(body.delayMs)
        ? Math.min(Math.max(0, Math.round(body.delayMs)), 30000)
        : 0;

    const endpointTarget = body?.endpoint ? pushSubscribers.get(body.endpoint) : undefined;
    const targets: StoredPushSubscriber[] = endpointTarget
      ? [endpointTarget]
      : Array.from(pushSubscribers.values()).filter(
          (entry) => !body?.promiseId || Boolean(entry.promises[body.promiseId])
        );

    if (targets.length === 0) {
      res.json({ ok: false, scheduledDelayMs: 0, deliveredCount: 0 });
      return;
    }

    const notificationPayload = {
      title: body?.title?.trim() || "PoliVaults Deadline Alert",
      body:
        body?.body?.trim() ||
        "A tracked civic commitment deadline requires citizen verification.",
      promiseId: body?.promiseId,
      state: body?.state,
      deadline: body?.deadline,
      url: `/?view=ledger${body?.promiseId ? `&promise=${encodeURIComponent(body.promiseId)}` : ""}${body?.state ? `&state=${encodeURIComponent(body.state)}` : ""}`,
      tag: body?.promiseId ? `pk-deadline-${body.promiseId}` : "pk-deadline-alert"
    };

    if (delayMs > 0) {
      setTimeout(() => {
        void dispatchPushToTargets(targets, notificationPayload);
      }, delayMs);
      res.json({ ok: true, scheduledDelayMs: delayMs, deliveredCount: targets.length });
      return;
    }

    const deliveredCount = await dispatchPushToTargets(targets, notificationPayload);
    res.json({ ok: deliveredCount > 0, scheduledDelayMs: 0, deliveredCount });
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
    app.get("/service-worker.js", (_req, res) => {
      try {
        const result = esbuild.buildSync({
          entryPoints: [path.resolve(__dirname, "src/service-worker.ts")],
          bundle: true,
          write: false,
          format: "iife",
          target: "es2022"
        });
        const code = result.outputFiles?.[0]?.text ?? "";
        res.setHeader("Content-Type", "application/javascript; charset=utf-8");
        res.setHeader("Cache-Control", "no-cache");
        res.setHeader("Service-Worker-Allowed", "/");
        res.send(code);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Failed to bundle service worker";
        res.status(500).type("text/plain").send(message);
      }
    });

    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: "spa"
    });
    app.use(vite.middlewares);

    const server = app.listen(PORT, "0.0.0.0", () => {
      console.log(`PoliVaults running on http://localhost:${PORT}`);
    });
    server.on("error", async (err: NodeJS.ErrnoException) => {
      if (err.code === "EADDRINUSE") {
        console.error(`Port ${PORT} is already in use. Closing duplicate dev server instance.`);
        await vite.close().catch(() => {});
        process.exit(1);
      }
      console.error("Server error:", err);
    });
    return;
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`PoliVaults running on http://localhost:${PORT}`);
  });
  server.on("error", (err: NodeJS.ErrnoException) => {
    if (err.code === "EADDRINUSE") {
      console.error(`Port ${PORT} is already in use.`);
      process.exit(1);
    }
    console.error("Server error:", err);
  });
}

startServer();
