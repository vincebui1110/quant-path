import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { streamSSE } from "hono/streaming";

import { runTutor } from "./quant.js";

/**
 * Standalone Quant Path tutor endpoint.
 *
 * Runs as its own process/port so its public tunnel hostname exposes ONLY the
 * tutor (no Team-Em portal surface). Auth = a shared bearer token (the learner
 * types a passphrase once in the widget); this keeps subscription usage gated
 * to the owner without needing Cloudflare Access on this hostname.
 */

const app = new Hono();
const PORT = Number(process.env.QUANT_PORT || 8788);
const TOKEN = (process.env.QUANT_TUTOR_TOKEN || "").trim();
// Comma-separated origins allowed to call this endpoint (your GitHub Pages site).
const ALLOWED_ORIGINS = (process.env.QUANT_ALLOWED_ORIGINS || "https://vincebui1110.github.io")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

const MAX_TURNS = 12;

function corsHeaders(origin: string): Record<string, string> {
  const ok = ALLOWED_ORIGINS.includes(origin);
  return {
    "Access-Control-Allow-Origin": ok ? origin : ALLOWED_ORIGINS[0] || "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

app.options("/quant/chat", (c) => {
  const h = corsHeaders(c.req.header("Origin") || "");
  return new Response(null, { status: 204, headers: h });
});

app.get("/quant/health", (c) => c.json({ ok: true, model: process.env.QUANT_MODEL || "claude-sonnet-4-6" }));

// Lightweight passphrase check (no model call) so the widget can validate the
// unlock instantly and show right/wrong feedback.
app.options("/quant/auth", (c) => {
  const h = corsHeaders(c.req.header("Origin") || "");
  return new Response(null, { status: 204, headers: h });
});
app.post("/quant/auth", (c) => {
  const cors = corsHeaders(c.req.header("Origin") || "");
  if (TOKEN) {
    const auth = c.req.header("Authorization") || "";
    const presented = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
    if (presented !== TOKEN) return c.json({ ok: false }, 401, cors);
  }
  return c.json({ ok: true }, 200, cors);
});

app.post("/quant/chat", async (c) => {
  const origin = c.req.header("Origin") || "";
  const cors = corsHeaders(origin);
  // Set CORS on the context so the streamSSE response carries them too
  // (streamSSE does not accept a headers arg like c.json does).
  Object.entries(cors).forEach(([k, v]) => c.header(k, v));

  // Bearer-token gate.
  if (TOKEN) {
    const auth = c.req.header("Authorization") || "";
    const presented = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
    if (presented !== TOKEN) {
      return c.json({ error: "unauthorized" }, 401, cors);
    }
  }

  const body = await c.req.json().catch(() => ({} as any));
  const lang = body?.lang === "vi" ? "vi" : "en";
  const lessonContext = typeof body?.lessonContext === "string" ? body.lessonContext : "";
  const messages: Array<{ role: string; content: string }> = Array.isArray(body?.messages) ? body.messages : [];

  const recent = messages
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .slice(-MAX_TURNS);
  const last = recent[recent.length - 1];
  if (!last || last.role !== "user") {
    return c.json({ error: "no_user_message" }, 400, cors);
  }

  // The Agent SDK query is single-prompt; fold prior turns into a transcript so
  // the tutor keeps short-term context without server-side session storage.
  const priorTurns = recent.slice(0, -1);
  const prefix = priorTurns.length
    ? "Conversation so far:\n" +
      priorTurns.map((m) => (m.role === "user" ? "Learner: " : "Tutor: ") + m.content).join("\n") +
      "\n\nLearner's new question:\n"
    : "";
  const prompt = prefix + last.content;

  return streamSSE(
    c,
    async (stream) => {
      for await (const ev of runTutor(prompt, lang, lessonContext)) {
        await stream.writeSSE({ event: ev.type, data: JSON.stringify(ev.data) });
      }
      await stream.writeSSE({ event: "end", data: "{}" });
    },
    async (err, stream) => {
      await stream.writeSSE({ event: "error", data: JSON.stringify(String(err?.message || err)) });
    }
  );
});

serve({ fetch: app.fetch, port: PORT }, (info) => {
  console.log(`[quant-tutor] listening on http://localhost:${info.port}`);
  console.log(`[quant-tutor] token gate: ${TOKEN ? "ON" : "OFF (set QUANT_TUTOR_TOKEN)"}`);
  console.log(`[quant-tutor] allowed origins: ${ALLOWED_ORIGINS.join(", ")}`);
});
