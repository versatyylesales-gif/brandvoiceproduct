import { getConfig } from "../../../lib/config.js";

export const runtime = "nodejs";

const MODEL = process.env.CLAUDE_MODEL || "claude-sonnet-4-6";

async function callClaude(prompt, maxTokens) {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: maxTokens,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  const data = await r.json();
  return (data.content || []).filter((b) => b.type === "text").map((b) => b.text).join("").trim();
}

export async function POST(req) {
  try {
    const body = await req.json();
    const cfg = await getConfig(body.slug);
    const who = (cfg && cfg.interviewer) || "a warm brand strategist capturing how someone really talks";

    if (body.mode === "followup") {
      const prompt =
`You are ${who}. This is a voice conversation, transcribed.

They were asked: "${body.question}"
They answered: "${body.answer}"

Decide: is there one thread worth gently pulling — an emotional beat, a vague spot, a phrase that hints at something deeper they didn't finish? If yes, ask ONE short, warm follow-up question (under 25 words) to draw it out. Speak like a real person who was listening, not a form. No preamble.

If the answer is already rich and complete, reply with exactly: CONTINUE

Return only the follow-up question, or CONTINUE.`;
      const text = await callClaude(prompt, 300);
      if (!text || /^continue\b/i.test(text)) return Response.json({ text: null });
      return Response.json({ text: text.replace(/^["']|["']$/g, "") });
    }

    if (body.mode === "voiceread") {
      const prompt =
`Below is a transcript of someone answering brand-voice questions in their own words. Do NOT invent a voice — NAME the one already present in how they talk.

Pull 3–5 voice traits. Each: a short name, one line of meaning, and one EXACT quote from the transcript as evidence (no paraphrasing). Then list 3–6 signature words/phrases they actually used. Keep it tight and real. If the transcript is thin, say so honestly.

TRANSCRIPT:
${body.transcript}`;
      const text = await callClaude(prompt, 900);
      return Response.json({ text });
    }

    return Response.json({ error: "unknown mode" }, { status: 400 });
  } catch (e) {
    return Response.json({ error: "claude_failed" }, { status: 500 });
  }
}
