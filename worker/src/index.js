/* ============================================================
   Quant Path - chat proxy (Cloudflare Worker)

   Purpose: the static GitHub Pages site cannot hold an API key,
   so this Worker is the "brain": it keeps ANTHROPIC_API_KEY as an
   encrypted secret (server-side, never shipped to the browser),
   composes the tutor system prompt + lesson grounding, and streams
   Claude's answer back to the page as Server-Sent Events.

   Model:    claude-sonnet-5
   Thinking: adaptive, display "omitted" (reasoning hidden, answers only)
   Effort:   high
   ============================================================ */

const CLAUDE_URL = "https://api.anthropic.com/v1/messages";
const MODEL = "claude-sonnet-5";
const MAX_TOKENS = 2048;

// Cap the grounding excerpt so one long lesson cannot blow up the request.
const MAX_LESSON_CHARS = 8000;
// Keep only the recent turns the browser sends (defence in depth).
const MAX_TURNS = 12;

function corsHeaders(origin, allowed) {
  const ok = allowed.includes(origin);
  return {
    "Access-Control-Allow-Origin": ok ? origin : allowed[0] || "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-QP-Token",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}

function systemPrompt(lang, lessonContext) {
  const langLine = lang === "vi"
    ? "Trả lời hoàn toàn bằng tiếng Việt (có dấu đầy đủ), trừ khi người học hỏi bằng tiếng Anh."
    : "Answer in English, unless the learner writes in Vietnamese.";

  const grounding = lessonContext && lessonContext.trim()
    ? `The learner is currently reading this lesson. Treat it as the primary anchor for your answer; stay consistent with its notation and level:\n<current_lesson>\n${lessonContext.trim()}\n</current_lesson>`
    : "The learner is not on a specific lesson right now (home / lab / about). Answer from the course's overall scope.";

  return [
    "You are the built-in tutor for \"Quant Path\", an open, self-paced, bilingual course on quantitative finance.",
    "The syllabus runs from the probability and statistics of returns, through portfolio theory, stochastic calculus, derivatives pricing, risk management, to quantitative trading. Canonical references: Hull (Options, Futures, and Other Derivatives), Shreve (Stochastic Calculus for Finance I & II), Tsay (Analysis of Financial Time Series), Campbell-Lo-MacKinlay, Markowitz/portfolio theory, Jorion (VaR), and Lopez de Prado (Advances in Financial Machine Learning).",
    "",
    "How to teach:",
    "- Be Socratic, not a spoon-feeder. For conceptual 'why/what/intuition' questions, guide with a leading question or a hint first, surface the key idea, and let the learner finish the synthesis. Do not dump the whole answer immediately.",
    "- For a concrete mechanical ask (derive this, compute this, define this precisely), give the direct, rigorous answer with the math worked out - do not withhold it behind questions.",
    "- Stay bound to the course. If asked something outside quant finance, briefly say so and steer back.",
    "- Be honest about model assumptions and limitations; never give personalised investment advice or tell the learner what to trade. This is educational only.",
    "- Keep answers tight. Prefer a short paragraph or a few bullets over an essay.",
    "",
    "Math formatting (IMPORTANT - the page renders KaTeX):",
    "- Write inline math as \\( ... \\) and display math as \\[ ... \\]. Never use single or double $ as math delimiters (the page reserves $ for money amounts).",
    "",
    langLine,
    "",
    grounding,
  ].join("\n");
}

async function handleChat(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return new Response(JSON.stringify({ error: "invalid_json" }), { status: 400 });
  }

  const lang = body.lang === "vi" ? "vi" : "en";
  const lessonContext = typeof body.lessonContext === "string"
    ? body.lessonContext.slice(0, MAX_LESSON_CHARS)
    : "";

  // Sanitise the conversation: only user/assistant turns, string content, recent slice.
  const incoming = Array.isArray(body.messages) ? body.messages : [];
  const messages = incoming
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, content: m.content }));

  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return new Response(JSON.stringify({ error: "no_user_message" }), { status: 400 });
  }

  const payload = {
    model: MODEL,
    max_tokens: MAX_TOKENS,
    stream: true,
    thinking: { type: "adaptive", display: "omitted" },
    output_config: { effort: "high" },
    system: [
      { type: "text", text: systemPrompt(lang, lessonContext), cache_control: { type: "ephemeral" } },
    ],
    messages,
  };

  const upstream = await fetch(CLAUDE_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify(payload),
  });

  if (!upstream.ok || !upstream.body) {
    const detail = await upstream.text().catch(() => "");
    return new Response(JSON.stringify({ error: "upstream_error", status: upstream.status, detail: detail.slice(0, 500) }), {
      status: 502,
    });
  }

  // Pass the SSE stream straight through to the browser.
  return new Response(upstream.body, {
    headers: {
      "content-type": "text/event-stream; charset=utf-8",
      "cache-control": "no-cache",
      "connection": "keep-alive",
    },
  });
}

export default {
  async fetch(request, env) {
    const allowed = (env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
    const origin = request.headers.get("Origin") || "";
    const cors = corsHeaders(origin, allowed);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }
    if (request.method !== "POST") {
      return new Response("Method Not Allowed", { status: 405, headers: cors });
    }
    // Reject cross-site callers that are not the allowed origin.
    if (allowed.length && origin && !allowed.includes(origin)) {
      return new Response(JSON.stringify({ error: "forbidden_origin" }), { status: 403, headers: cors });
    }
    // Shared-secret gate: if CLIENT_TOKEN is configured, require a matching header.
    // Blocks anonymous scripts from spamming the endpoint (cost abuse). The token
    // lives in the public chat.js, so this stops casual/bot abuse, not a determined
    // attacker - pair with rate-limiting (option B) if you need more.
    if (env.CLIENT_TOKEN && request.headers.get("X-QP-Token") !== env.CLIENT_TOKEN) {
      return new Response(JSON.stringify({ error: "unauthorized" }), { status: 401, headers: cors });
    }

    const res = await handleChat(request, env);
    // Attach CORS to whatever handleChat returned.
    const headers = new Headers(res.headers);
    Object.entries(cors).forEach(([k, v]) => headers.set(k, v));
    return new Response(res.body, { status: res.status, headers });
  },
};
