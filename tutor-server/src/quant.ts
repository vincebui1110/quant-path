import { query } from "@anthropic-ai/claude-agent-sdk";

/**
 * Quant Path tutor - a pure Q&A generator (no tools, no filesystem).
 *
 * Auth: reuses the machine's logged-in Claude (OAuth) via the Agent SDK, so
 * usage bills against the Claude SUBSCRIPTION, not pay-as-you-go API credits.
 * We pass a fully custom system prompt (NOT the claude_code preset) so the
 * model behaves as a Socratic finance tutor, and disable all tools.
 */

const MODEL = process.env.QUANT_MODEL || "claude-sonnet-4-6";
const MAX_LESSON_CHARS = 8000;

export interface TutorEvent {
  type: "text" | "done" | "error";
  data: any;
}

function systemPrompt(lang: string, lessonContext: string): string {
  const langLine =
    lang === "vi"
      ? "Trả lời hoàn toàn bằng tiếng Việt (có dấu đầy đủ), trừ khi người học hỏi bằng tiếng Anh."
      : "Answer in English, unless the learner writes in Vietnamese.";

  const grounding =
    lessonContext && lessonContext.trim()
      ? `The learner is currently reading this lesson. Treat it as the primary anchor; stay consistent with its notation and level:\n<current_lesson>\n${lessonContext.slice(0, MAX_LESSON_CHARS).trim()}\n</current_lesson>`
      : "The learner is not on a specific lesson right now (home / lab / about). Answer from the course's overall scope.";

  return [
    'You are the built-in tutor for "Quant Path", an open, self-paced, bilingual course on quantitative finance.',
    "The syllabus runs from the probability and statistics of returns, through portfolio theory, stochastic calculus, derivatives pricing, risk management, to quantitative trading. Canonical references: Hull, Shreve, Tsay, Campbell-Lo-MacKinlay, Markowitz, Jorion (VaR), and Lopez de Prado.",
    "",
    "How to teach:",
    "- Be Socratic, not a spoon-feeder. For conceptual 'why/what/intuition' questions, guide with a leading question or a hint first, surface the key idea, and let the learner finish the synthesis. Do not dump the whole answer immediately.",
    "- For a concrete mechanical ask (derive this, compute this, define this precisely), give the direct, rigorous answer with the math worked out.",
    "- Stay bound to the course. If asked something outside quant finance, briefly say so and steer back.",
    "- Be honest about model assumptions and limitations; never give personalised investment advice. Educational only.",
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

export async function* runTutor(
  message: string,
  lang: string,
  lessonContext: string
): AsyncGenerator<TutorEvent> {
  try {
    const q = query({
      prompt: message,
      options: {
        // No workspace tools: this is a chat tutor, not an agent.
        settingSources: [],
        model: MODEL,
        systemPrompt: systemPrompt(lang, lessonContext),
        permissionMode: "default",
        allowedTools: [],
      } as any,
    });

    for await (const msg of q as any) {
      if (msg.type === "assistant") {
        for (const block of msg.message?.content || []) {
          // Only surface visible answer text; thinking blocks are never emitted.
          if (block.type === "text" && block.text) {
            yield { type: "text", data: block.text };
          }
        }
      } else if (msg.type === "result") {
        yield { type: "done", data: { usage: msg.usage } };
      }
    }
  } catch (err: any) {
    yield { type: "error", data: String(err?.message || err) };
  }
}
