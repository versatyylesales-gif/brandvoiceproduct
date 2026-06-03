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
  if (data.type === "error" || !data.content) {
    throw new Error(data.error?.message || "claude_error");
  }
  return (data.content || [])
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("")
    .trim();
}

export async function POST(req) {
  try {
    const { slug, transcript } = await req.json();
    if (!slug || !transcript) {
      return Response.json({ error: "missing slug or transcript" }, { status: 400 });
    }

    const [brandVoice, creativeBrief, actionPlan] = await Promise.all([
      callClaude(
        `Below is a transcript of someone answering brand-voice questions in their own words.
Do NOT invent a voice. NAME the one already present in how they talk.

Produce a Brand Voice Document with these exact sections:
1. Voice in one line — the whole voice compressed to a sentence a stranger can act on
2. Voice traits — 4-6 named traits, each: trait name | one-line meaning | exact quote from transcript as evidence (never paraphrased)
3. Proprietary concepts — 1-3 phrases/ideas they already own that no one else says; name them, define them, note where they came from
4. Signature lexicon — 8-12 words or phrases they actually used in the transcript
5. ALWAYS list — 5 rules a draft must follow to sound like them
6. NEVER list — 5 things they would never say (including generic AI phrases)
7. Voice Test — 4 yes/no checks to run on any draft before it ships

Evidence is mandatory. If the transcript is thin on a section, say so. Do not fabricate.

TRANSCRIPT:
${transcript}`,
        1200
      ),

      callClaude(
        `Based on this intake transcript, produce a Creative Brief — the strategic foundation
for all their content. Structure it as:

1. Who they are (2-3 sentences, specific to this person)
2. The audience — one real person, their state of mind, what they believe now vs. what they need to believe to act
3. The gap — what they currently project online vs. what they want to project (use their words)
4. The positioning wedge — the one angle they own that competitors don't
5. Core messages — 3-5 key statements that should show up across all their content (in their voice)
6. Tone rules — 3 positive rules and 3 prohibitions specific to this person's communication style
7. The emotional target — what a viewer/reader should FEEL after engaging with their content (pull from their words)

Be specific. Pull directly from the transcript. If information wasn't provided, mark it
[needs follow-up] rather than inventing.

TRANSCRIPT:
${transcript}`,
        1000
      ),

      callClaude(
        `Based on this intake transcript, produce a Content Goals & Action Plan. Structure it as:

1. Primary content goal — the single most important thing their content needs to accomplish
   right now, based on what they said (not what sounds good)
2. Content pillars — 3 recurring themes their content should live inside, derived from their answers
3. Recommended formats — ranked list of content types best suited to their voice, audience,
   and stated goals (e.g. educational carousels, short-form video, newsletter, etc.) with one line
   explaining WHY each fits them specifically
4. First 30 days — 5 specific, actionable content pieces they could create immediately from
   this conversation alone (with a working title and one-line description for each)
5. What to build next — the skill or system they need in their content pipeline
   (e.g. 'a repurposing engine for video transcripts', 'a short-form hook library',
   'an email nurture sequence') with rationale
6. Open gaps — questions this intake didn't fully answer that would sharpen the strategy

Pull everything from the transcript. Mark gaps honestly.

TRANSCRIPT:
${transcript}`,
        1000
      ),
    ]);

    return Response.json({ brandVoice, creativeBrief, actionPlan });
  } catch (e) {
    console.error("generate error:", e);
    return Response.json({ error: "generation_failed" }, { status: 500 });
  }
}
