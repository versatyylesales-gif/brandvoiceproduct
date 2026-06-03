import { sql } from "../../../lib/db.js";

export const runtime = "nodejs";

export async function POST(req) {
  try {
    const { slug, answers, transcript_md } = await req.json();
    if (!slug || !answers) {
      return Response.json({ error: "missing slug or answers" }, { status: 400 });
    }
    const rows = await sql`
      insert into submissions (client_slug, answers, transcript_md)
      values (${slug}, ${sql.json(answers)}, ${transcript_md || null})
      returning id
    `;
    return Response.json({ ok: true, id: rows[0].id });
  } catch (e) {
    // Don't lose the client's work if the DB hiccups — tell the client to download instead.
    return Response.json({ ok: false, error: "save_failed" }, { status: 500 });
  }
}
