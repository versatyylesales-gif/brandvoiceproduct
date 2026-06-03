"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";

const STYLES = `
.cl-root {
  min-height: 100vh; width: 100%;
  background: radial-gradient(120% 80% at 50% 18%, var(--bg2) 0%, var(--bg) 55%, #050403 100%);
  color: var(--cream); font-family: var(--body-font);
  position: relative; overflow-x: hidden; display: flex; flex-direction: column; align-items: center;
}
.cl-root::before {
  content: ""; position: fixed; inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.025'/%3E%3C/svg%3E");
  pointer-events: none; z-index: 0;
}
.cl-wrap { position: relative; z-index: 1; width: 100%; max-width: 720px; padding: 48px 28px 80px; }
.cl-eyebrow { font-family: var(--body-font); font-style: italic; color: var(--accent); letter-spacing: 0.04em; font-size: 17px; text-align: center; opacity: 0.92; }
.cl-display { font-family: var(--display-font); font-weight: 600; text-transform: uppercase; letter-spacing: 0.14em; text-align: center;
  background: linear-gradient(180deg, var(--accent-bright), var(--accent-deep));
  -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; line-height: 1.05; }
.cl-rule { width: 90px; height: 1px; margin: 22px auto; background: linear-gradient(90deg, transparent, var(--accent), transparent); }
.cl-label { text-transform: uppercase; letter-spacing: 0.32em; font-size: 11px; color: var(--accent); opacity: 0.7; }
.cl-card { background: linear-gradient(180deg, rgba(255,255,255,0.04), rgba(0,0,0,0.25));
  border: 1px solid var(--line); border-radius: 4px; padding: 40px 36px;
  box-shadow: 0 30px 80px -40px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.04); backdrop-filter: blur(2px); }
.cl-q { font-family: var(--display-font); font-weight: 500; font-size: 30px; line-height: 1.28; color: var(--cream); letter-spacing: 0.005em; }
@media (max-width: 560px){ .cl-q { font-size: 24px; } .cl-wrap { padding: 32px 18px 64px; } .cl-card{ padding: 28px 22px; } }
.cl-textarea { width: 100%; margin-top: 26px; background: rgba(0,0,0,0.35); border: 1px solid var(--line); border-radius: 4px;
  color: var(--cream); font-family: var(--body-font); font-size: 18px; line-height: 1.6; padding: 18px; min-height: 150px; resize: vertical; outline: none;
  transition: border-color .25s ease, box-shadow .25s ease; }
.cl-textarea:focus { border-color: var(--accent); box-shadow: 0 0 0 1px rgba(255,255,255,0.12); }
.cl-textarea::placeholder { color: var(--muted); font-style: italic; }
.cl-mic-row { display: flex; align-items: center; gap: 16px; margin-top: 22px; flex-wrap: wrap; }
.cl-mic { display: inline-flex; align-items: center; gap: 11px; background: transparent; border: 1px solid var(--accent); color: var(--accent);
  font-family: var(--body-font); font-size: 15px; letter-spacing: 0.04em; padding: 12px 20px; border-radius: 40px; cursor: pointer; transition: all .25s ease; }
.cl-mic:hover { background: rgba(255,255,255,0.05); }
.cl-mic.live { background: var(--accent); color: #14100a; border-color: var(--accent-bright); }
.cl-dot { width: 9px; height: 9px; border-radius: 50%; background: currentColor; }
.cl-mic.live .cl-dot { animation: pulse 1.1s infinite ease-in-out; }
@keyframes pulse { 0%,100%{ transform: scale(1); opacity:1 } 50%{ transform: scale(1.7); opacity:0.4 } }
.cl-hint { color: var(--muted); font-size: 14px; font-style: italic; }
.cl-followup { margin-top: 26px; padding: 20px 22px; border-left: 2px solid var(--accent); background: rgba(255,255,255,0.04); border-radius: 0 4px 4px 0; animation: fadeUp .5s ease both; }
.cl-followup .who { color: var(--accent); font-style: italic; font-size: 14px; letter-spacing: 0.03em; margin-bottom: 7px; }
.cl-followup .msg { color: var(--cream); font-size: 19px; font-family: var(--display-font); line-height: 1.35; }
.cl-actions { display: flex; align-items: center; justify-content: space-between; margin-top: 30px; gap: 14px; }
.cl-btn { font-family: var(--body-font); font-size: 16px; letter-spacing: 0.05em; padding: 13px 30px; border-radius: 3px; cursor: pointer; transition: all .25s ease; border: 1px solid transparent; }
.cl-btn-primary { background: linear-gradient(180deg, var(--accent-bright), var(--accent-deep)); color: #14100a; font-weight: 600; border: none; }
.cl-btn-primary:hover { filter: brightness(1.08); transform: translateY(-1px); }
.cl-btn-primary:disabled { opacity: 0.4; cursor: not-allowed; transform: none; filter: none; }
.cl-btn-ghost { background: transparent; color: var(--muted); border: 1px solid var(--line); }
.cl-btn-ghost:hover { color: var(--cream); border-color: var(--accent); }
.cl-progress { display: flex; gap: 6px; justify-content: center; margin-bottom: 14px; flex-wrap: wrap; }
.cl-seg { width: 30px; height: 3px; border-radius: 2px; background: rgba(255,255,255,0.12); transition: background .4s ease; }
.cl-seg.done { background: var(--accent-deep); }
.cl-seg.active { background: var(--accent-bright); }
.cl-fade { animation: fadeUp .55s ease both; }
@keyframes fadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
.cl-toggle { display: inline-flex; align-items: center; gap: 10px; cursor: pointer; color: var(--muted); font-size: 14px; }
.cl-switch { width: 40px; height: 22px; border-radius: 20px; background: rgba(255,255,255,0.14); position: relative; transition: background .25s; }
.cl-switch.on { background: var(--accent); }
.cl-knob { position: absolute; top: 2px; left: 2px; width: 18px; height: 18px; border-radius: 50%; background: var(--bg); transition: left .25s; }
.cl-switch.on .cl-knob { left: 20px; }
.cl-thinking { color: var(--accent); font-style: italic; font-size: 15px; margin-top: 24px; display: flex; align-items: center; gap: 8px; }
.cl-thinking .cl-dot { animation: pulse 1.1s infinite ease-in-out; }
.cl-transcript { margin-top: 26px; max-height: 360px; overflow-y: auto; padding-right: 8px; border-top: 1px solid var(--line); }
.cl-tphase { color: var(--accent); text-transform: uppercase; letter-spacing: 0.28em; font-size: 11px; margin: 22px 0 10px; }
.cl-tq { font-family: var(--display-font); font-size: 18px; color: var(--cream); opacity: 0.85; }
.cl-ta { font-size: 16px; color: var(--cream); margin: 6px 0 4px; line-height: 1.55; }
.cl-tabs { display: flex; gap: 8px; margin-bottom: 16px; flex-wrap: wrap; }
.cl-tab { font-family: var(--body-font); font-size: 14px; letter-spacing: 0.05em; padding: 8px 18px; border-radius: 40px; cursor: pointer; transition: all .2s ease; background: transparent; color: var(--muted); border: 1px solid var(--line); }
.cl-tab:hover { color: var(--cream); border-color: var(--accent); }
.cl-tab.active { color: var(--accent); border-color: var(--accent); }
.cl-output { margin-top: 0; padding: 20px 22px; border-left: 2px solid var(--accent); background: rgba(255,255,255,0.04); border-radius: 0 4px 4px 0; max-height: 480px; overflow-y: auto; }
.cl-output pre { font-family: var(--body-font); font-size: 16px; line-height: 1.65; color: var(--cream); white-space: pre-wrap; word-break: break-word; margin: 0; }
`;

export default function IntakeClient({ config, slug }) {
  const BRAND = config.brand;
  const PHASES = config.phases;
  const theme = config.theme || {};

  const QUESTIONS = PHASES.flatMap((p, pi) =>
    p.questions.map((q, qi) => ({ id: `${pi}-${qi}`, phaseIndex: pi, phaseName: p.name, text: q }))
  );

  const rootVars = {
    "--accent": theme.accent || "#c9a24b",
    "--accent-bright": theme.accentBright || "#e3c477",
    "--accent-deep": theme.accentDeep || "#9c7a32",
    "--bg": theme.bg || "#0a0908",
    "--bg2": theme.bg2 || "#15120d",
    "--cream": theme.cream || "#ece4d2",
    "--muted": theme.muted || "#8c8270",
    "--line": "rgba(255,255,255,0.12)",
    "--display-font": theme.displayFont || "'Cormorant Garamond', serif",
    "--body-font": theme.bodyFont || "'EB Garamond', serif",
  };

  const [screen, setScreen] = useState("welcome");
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [aiOn, setAiOn] = useState(true);
  const [listening, setListening] = useState(false);
  const [speechOK, setSpeechOK] = useState(false);
  const [micError, setMicError] = useState("");
  const [followUp, setFollowUp] = useState(null);
  const [followedUp, setFollowedUp] = useState({});
  const [thinking, setThinking] = useState(false);
  const [saveState, setSaveState] = useState("idle"); // idle | saving | saved | error
  const [outputs, setOutputs] = useState(null);       // { brandVoice, creativeBrief, actionPlan }
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState(false);
  const [activeTab, setActiveTab] = useState("brandVoice");

  const recRef = useRef(null);
  const baseRef = useRef("");
  const finalRef = useRef("");
  const idxRef = useRef(0);
  useEffect(() => { idxRef.current = idx; }, [idx]);

  const current = QUESTIONS[idx];
  const answerVal = current ? (answers[current.id] || "") : "";

  useEffect(() => {
    const SR = typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SR) return;
    const rec = new SR();
    rec.continuous = true; rec.interimResults = true; rec.lang = "en-US";
    rec.onresult = (e) => {
      let interim = "", fin = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript;
        if (e.results[i].isFinal) fin += t; else interim += t;
      }
      if (fin) finalRef.current += fin;
      const composed = (baseRef.current + finalRef.current + interim).replace(/\s+/g, " ").trimStart();
      const qid = QUESTIONS[idxRef.current].id;
      setAnswers((a) => ({ ...a, [qid]: composed }));
    };
    rec.onend = () => setListening(false);
    rec.onerror = (e) => {
      setListening(false);
      const code = e && e.error;
      if (code === "not-allowed" || code === "service-not-allowed") {
        setMicError("The browser blocked microphone access. Allow the mic for this site (the address-bar permission), then tap Speak again. You can also type your answer.");
      } else if (code === "audio-capture") setMicError("No microphone was found on this device.");
      else if (code === "no-speech") setMicError("Didn't catch anything — tap Speak and try again.");
      else if (code && code !== "aborted") setMicError("Voice input stopped (" + code + "). You can type instead.");
    };
    recRef.current = rec;
    setSpeechOK(true);
    return () => { try { rec.stop(); } catch (_) {} };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startListening = () => {
    if (!recRef.current) return;
    setMicError("");
    baseRef.current = answerVal ? answerVal + " " : "";
    finalRef.current = "";
    try { recRef.current.start(); setListening(true); }
    catch (_) { setMicError("Couldn't start the microphone. Allow mic access for this site, or type your answer."); setListening(false); }
  };
  const stopListening = () => { if (recRef.current) { try { recRef.current.stop(); } catch (_) {} } setListening(false); };
  const toggleMic = () => (listening ? stopListening() : startListening());
  const setAnswerText = (qid, text) => setAnswers((a) => ({ ...a, [qid]: text }));

  const askFollowUp = useCallback(async (question, answer) => {
    try {
      const r = await fetch("/api/claude", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ mode: "followup", slug, question, answer }),
      });
      const data = await r.json();
      return data.text || null;
    } catch (_) { return null; }
  }, [slug]);

  const buildMarkdown = useCallback(() => {
    let md = `# ${BRAND.firm}\n## Brand Voice Intake — Transcript\n\n`;
    PHASES.forEach((p, pi) => {
      md += `### Phase ${pi + 1} — ${p.name}\n\n`;
      p.questions.forEach((q, qi) => {
        const id = `${pi}-${qi}`;
        md += `**Q:** ${q}\n\n**A:** ${(answers[id] || "").trim() || "_(skipped)_"}\n\n`;
      });
    });
    return md;
  }, [answers, BRAND.firm, PHASES]);

  const saveSubmission = useCallback(async (generatedOutputs) => {
    setSaveState("saving");
    try {
      const r = await fetch("/api/submit", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({
          slug,
          answers,
          transcript_md: buildMarkdown(),
          generated_outputs: generatedOutputs || null,
        }),
      });
      const data = await r.json();
      setSaveState(data.ok ? "saved" : "error");
    } catch (_) { setSaveState("error"); }
  }, [slug, answers, buildMarkdown]);

  const goComplete = useCallback(async () => {
    setScreen("complete");
    setGenerating(true);
    setGenError(false);
    let generatedOutputs = null;
    try {
      const r = await fetch("/api/generate", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ slug, transcript: buildMarkdown() }),
      });
      const data = await r.json();
      if (data.error) throw new Error(data.error);
      generatedOutputs = data;
      setOutputs(data);
      setActiveTab("brandVoice");
    } catch (_) {
      setGenError(true);
    } finally {
      setGenerating(false);
    }
    saveSubmission(generatedOutputs);
  }, [slug, buildMarkdown, saveSubmission]);

  const advance = () => {
    setFollowUp(null); stopListening();
    if (idx + 1 >= QUESTIONS.length) goComplete();
    else setIdx((i) => i + 1);
  };

  const handleContinue = async () => {
    if (listening) stopListening();
    const qid = current.id;
    if (followUp && followUp.qid === qid) { advance(); return; }
    if (aiOn && !followedUp[qid] && answerVal.trim().length > 12) {
      setThinking(true);
      const fu = await askFollowUp(current.text, answerVal);
      setThinking(false);
      setFollowedUp((f) => ({ ...f, [qid]: true }));
      if (fu) { setFollowUp({ qid, text: fu }); return; }
    }
    advance();
  };

  const downloadMd = () => {
    const blob = new Blob([buildMarkdown()], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `${slug}-intake-transcript.md`;
    document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  };
  const copyMd = async () => { try { await navigator.clipboard.writeText(buildMarkdown()); } catch (_) {} };

  const downloadReport = () => {
    if (!outputs) return;
    const content = `# ${BRAND.firm} — Onboarding Report\n\n## Brand Voice Document\n\n${outputs.brandVoice}\n\n---\n\n## Creative Brief\n\n${outputs.creativeBrief}\n\n---\n\n## Content Goals & Action Plan\n\n${outputs.actionPlan}\n\n---\n\n## Interview Transcript\n\n${buildMarkdown()}`;
    const blob = new Blob([content], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `${slug}-onboarding-report.md`;
    document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  };

  return (
    <div className="cl-root" style={rootVars}>
      <style>{STYLES}</style>
      <div className="cl-wrap">

        {screen === "welcome" && (
          <div className="cl-fade">
            <div className="cl-eyebrow">{BRAND.firm}</div>
            <h1 className="cl-display" style={{ fontSize: 40, marginTop: 14 }}>Find Your Voice</h1>
            <div className="cl-rule" />
            <div className="cl-card" style={{ marginTop: 8 }}>
              <p style={{ fontSize: 19, lineHeight: 1.7 }}>{BRAND.intro}</p>
              <div style={{ marginTop: 26, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
                <div className="cl-toggle" onClick={() => setAiOn((v) => !v)}>
                  <div className={`cl-switch ${aiOn ? "on" : ""}`}><div className="cl-knob" /></div>
                  <span>Conversational follow-ups {aiOn ? "on" : "off"}</span>
                </div>
                <button className="cl-btn cl-btn-primary" onClick={() => setScreen("interview")}>Begin</button>
              </div>
              {!speechOK && (
                <p className="cl-hint" style={{ marginTop: 18 }}>
                  Voice transcription works best in Chrome. If the mic doesn't appear, you can type your answers instead.
                </p>
              )}
            </div>
            <p style={{ textAlign: "center", marginTop: 22, color: "var(--muted)", fontStyle: "italic", fontSize: 15 }}>{BRAND.tagline}</p>
          </div>
        )}

        {screen === "interview" && current && (
          <div>
            <div className="cl-progress">
              {PHASES.map((p, pi) => (
                <div key={pi} className={`cl-seg ${pi < current.phaseIndex ? "done" : ""} ${pi === current.phaseIndex ? "active" : ""}`} />
              ))}
            </div>
            <div style={{ textAlign: "center", marginBottom: 22 }}>
              <span className="cl-label">Phase {current.phaseIndex + 1} · {current.phaseName}</span>
            </div>

            <div className="cl-card cl-fade" key={current.id}>
              <p className="cl-q">{current.text}</p>
              <textarea className="cl-textarea" value={answerVal}
                placeholder={listening ? "Listening… just talk." : "Tap the mic and speak, or type here."}
                onChange={(e) => setAnswerText(current.id, e.target.value)} />

              <div className="cl-mic-row">
                {speechOK && (
                  <button className={`cl-mic ${listening ? "live" : ""}`} onClick={toggleMic}>
                    <span className="cl-dot" />{listening ? "Stop" : "Speak"}
                  </button>
                )}
                <span className="cl-hint">
                  {listening ? "Recording — your words appear above as you talk." : "You can edit anything before continuing."}
                </span>
              </div>

              {micError && (
                <p className="cl-hint" style={{ marginTop: 12, color: "var(--accent-bright)", fontStyle: "normal", lineHeight: 1.5 }}>{micError}</p>
              )}

              {thinking && (<div className="cl-thinking"><span className="cl-dot" /> listening to what you said…</div>)}

              {followUp && followUp.qid === current.id && (
                <div className="cl-followup">
                  <div className="who">one more thing —</div>
                  <div className="msg">{followUp.text}</div>
                  <p className="cl-hint" style={{ marginTop: 12 }}>Add to your answer above, then continue.</p>
                </div>
              )}

              <div className="cl-actions">
                <button className="cl-btn cl-btn-ghost" onClick={advance}>Skip</button>
                <button className="cl-btn cl-btn-primary" onClick={handleContinue} disabled={thinking}>
                  {idx + 1 >= QUESTIONS.length && !(followUp && followUp.qid === current.id) ? "Finish" : "Continue"}
                </button>
              </div>
            </div>
            <p style={{ textAlign: "center", marginTop: 18, color: "var(--muted)", fontSize: 14 }}>{idx + 1} of {QUESTIONS.length}</p>
          </div>
        )}

        {screen === "complete" && (
          <div className="cl-fade">
            <div className="cl-eyebrow">{BRAND.firm}</div>
            <h1 className="cl-display" style={{ fontSize: 36, marginTop: 14 }}>In Your Own Words</h1>
            <div className="cl-rule" />
            <div className="cl-card">
              <p style={{ fontSize: 18, lineHeight: 1.7 }}>{BRAND.closing}</p>

              <p className="cl-hint" style={{ marginTop: 16, fontStyle: "normal" }}>
                {saveState === "saving" && "Saving your responses…"}
                {saveState === "saved" && "✓ Your responses were saved."}
                {saveState === "error" && "Couldn't reach the database — please download your transcript so nothing is lost."}
              </p>

              {/* Three output tabs */}
              <div style={{ marginTop: 28 }}>
                {generating && (
                  <div className="cl-thinking"><span className="cl-dot" /> building your brand voice documents…</div>
                )}

                {!generating && genError && (
                  <div className="cl-followup" style={{ marginTop: 0 }}>
                    <div className="who">generation unavailable</div>
                    <div className="msg" style={{ fontFamily: "var(--body-font)", fontSize: 16, lineHeight: 1.65 }}>
                      Couldn't generate outputs — your transcript is saved below. Download it and run it through the Brand Voice Architect.
                    </div>
                  </div>
                )}

                {!generating && outputs && (
                  <>
                    <div className="cl-tabs">
                      {[
                        { key: "brandVoice", label: "Brand Voice" },
                        { key: "creativeBrief", label: "Creative Brief" },
                        { key: "actionPlan", label: "Action Plan" },
                      ].map(({ key, label }) => (
                        <button
                          key={key}
                          className={`cl-tab${activeTab === key ? " active" : ""}`}
                          onClick={() => setActiveTab(key)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                    <div className="cl-output">
                      <pre>{outputs[activeTab]}</pre>
                    </div>
                  </>
                )}
              </div>

              <div className="cl-actions" style={{ flexWrap: "wrap", justifyContent: "flex-start", gap: 12, marginTop: 24 }}>
                <button className="cl-btn cl-btn-primary" onClick={downloadMd}>Download transcript</button>
                <button className="cl-btn cl-btn-ghost" onClick={copyMd}>Copy</button>
                {outputs && (
                  <button className="cl-btn cl-btn-ghost" onClick={downloadReport}>Download full report</button>
                )}
              </div>

              <div className="cl-transcript">
                {PHASES.map((p, pi) => (
                  <div key={pi}>
                    <div className="cl-tphase">Phase {pi + 1} · {p.name}</div>
                    {p.questions.map((q, qi) => {
                      const id = `${pi}-${qi}`;
                      return (
                        <div key={id} style={{ marginBottom: 14 }}>
                          <div className="cl-tq">{q}</div>
                          <div className="cl-ta">{(answers[id] || "").trim() || "—"}</div>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
            <p style={{ textAlign: "center", marginTop: 22, color: "var(--muted)", fontStyle: "italic", fontSize: 15 }}>{BRAND.tagline}</p>
          </div>
        )}

      </div>
    </div>
  );
}
