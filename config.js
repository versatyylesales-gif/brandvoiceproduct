// ─────────────────────────────────────────────────────────────
// PROFESSION TEMPLATES — the interchangeable part.
// Add a profession here and the whole product supports it.
// A real client (in the `clients` DB table) references one of these
// by `profession` and can override brand/theme/questions.
// ─────────────────────────────────────────────────────────────

const GOLD = {
  accent: "#c9a24b",
  accentBright: "#e3c477",
  accentDeep: "#9c7a32",
  bg: "#0a0908",
  bg2: "#15120d",
  cream: "#ece4d2",
  muted: "#8c8270",
  displayFont: "'Cormorant Garamond', serif",
  bodyFont: "'EB Garamond', serif",
};

const ROSE = {
  accent: "#c98b86",
  accentBright: "#e7b4ad",
  accentDeep: "#9c5f59",
  bg: "#0c0807",
  bg2: "#1a1110",
  cream: "#efe3df",
  muted: "#8f807c",
  displayFont: "'Fraunces', serif",
  bodyFont: "'EB Garamond', serif",
};

const SAGE = {
  accent: "#8a9a7b",
  accentBright: "#b3c2a3",
  accentDeep: "#5f6e52",
  bg: "#08090a",
  bg2: "#11140f",
  cream: "#e6e8df",
  muted: "#7f857a",
  displayFont: "'Playfair Display', serif",
  bodyFont: "'EB Garamond', serif",
};

export const PROFESSION_TEMPLATES = {
  attorney: {
    profession: "attorney",
    theme: GOLD,
    brand: {
      firm: "Your Practice",
      tagline: "Compassionate. Transparent. Yours.",
      intro:
        "This isn't a form. It's a conversation — the kind we'd have sitting across from each other. There are no wrong answers, and you don't have to be polished. Just talk. Tap the mic and speak like you're explaining it to a friend. I'll listen, and sometimes I'll ask one thing back.",
      closing:
        "That's everything. What you just said — in your own words, your own rhythm — is the raw material your whole brand voice gets built from. Nothing here gets published. It's just so we can sound like you, not like every other attorney online.",
    },
    interviewer:
      "a warm, perceptive brand strategist interviewing an attorney to capture how she really talks, so her content can sound like her",
    basePhases: [
      { name: "Origin", questions: [
        "Why did you become an attorney? Not the resume version — the real one. What actually happened?",
        "Tell me about a moment in your work that reminded you exactly why you do this.",
      ]},
      { name: "The Output", questions: [
        "What do you want someone to feel after they watch your videos or read something you wrote? Not think — feel.",
        "What do you hate seeing other attorneys post online? What makes you cringe?",
      ]},
    ],
    practiceAreas: {
      pi: {
        label: "Personal Injury",
        interviewer: "a warm, perceptive brand strategist interviewing a personal injury attorney to capture how she really talks, so her content can sound like her",
        phases: [
          { name: "The Gap", questions: [
            "When someone finds you online right now — before they've ever spoken to you — what do you think they feel?",
            "What do you want them to feel?",
            "What's the difference between those two things, and why do you think that gap exists?",
          ]},
          { name: "The Client", questions: [
            "Who is the client you actually want that you're not getting right now?",
            "When you picture the person who needs you most — who is that? What's happening in their life the moment they pick up the phone to call you?",
            "What cases make you feel like yourself? What cases drain you?",
          ]},
          { name: "The Belief", questions: [
            "What do you believe about the law — or the legal system — that most attorneys won't say publicly?",
            "What's something people always get wrong about the legal system that genuinely frustrates you? The thing you keep having to correct.",
          ]},
          { name: "The Voice in Action", questions: [
            "Walk me through a traffic stop like I'm someone who has no idea what my rights are and I'm scared. Just talk to me like I'm that person.",
            "How would your closest client describe you to a friend who needed an attorney? Not the Google review version — what would they actually say?",
          ]},
        ]
      },
      criminal: {
        label: "Criminal Defense",
        interviewer: "a warm, perceptive brand strategist interviewing a criminal defense attorney to capture how she really talks, so her content can sound like her",
        phases: [
          { name: "The Stakes", questions: [
            "When someone is sitting across from you facing serious charges, what is the one thing they need to hear from you right in that moment?",
            "What's the hardest part about defending someone who the rest of the world has already judged?",
          ]},
          { name: "The System", questions: [
            "What does the prosecution constantly get wrong about the people you represent?",
            "If you could make the general public understand one truth about the criminal justice system, what would it be?",
          ]},
          { name: "The Voice in Action", questions: [
            "Your client is about to take a plea deal they shouldn't take because they're terrified of trial. How do you talk them out of it? Say it exactly how you would in the room.",
            "How do you tell a family that things didn't go the way you planned in court? Walk me through that conversation.",
          ]},
        ]
      },
      family: {
        label: "Family Law",
        interviewer: "a warm, perceptive brand strategist interviewing a family law attorney to capture how she really talks, so her content can sound like her",
        phases: [
          { name: "The Reality", questions: [
            "People walk into your office angry and wanting revenge. How do you de-escalate that and bring them back to reality?",
            "What's the most destructive mistake you see parents making during custody battles, and how do you stop them?",
          ]},
          { name: "The Outcome", questions: [
            "When the divorce is finalized, what does a true 'win' actually look like for your client? It's usually not what they thought it was on day one.",
            "What is a boundary you absolutely will not cross for a client, even if it costs you the case?",
          ]},
          { name: "The Voice in Action", questions: [
            "Your client is furious because their ex just did something petty, and they want to retaliate immediately. Talk them down. Exactly the way you'd say it.",
            "How do you explain to someone that they need to compromise on something they swore they would fight to the death over?",
          ]},
        ]
      },
      estate: {
        label: "Estate Planning",
        interviewer: "a warm, perceptive brand strategist interviewing an estate planning attorney to capture how she really talks, so her content can sound like her",
        phases: [
          { name: "The Resistance", questions: [
            "People put off estate planning because they don't want to think about dying. How do you shift the conversation so it feels like peace instead of fear?",
            "What's the messiest family situation you've had to untangle because someone didn't plan ahead? Don't use names, just the dynamic.",
          ]},
          { name: "The Legacy", questions: [
            "Beyond the money and the house, what is the real thing you're protecting for your clients when you draft their plan?",
            "What do people misunderstand about how their children will react to their inheritance?",
          ]},
          { name: "The Voice in Action", questions: [
            "A couple is sitting in front of you. One wants to give everything equally, the other wants to cut out a problematic child. How do you guide them through that disagreement? Talk exactly how you would in the room.",
            "Explain what a trust actually does to someone who thinks it's only for the ultra-wealthy. Say it like you're talking to a close friend.",
          ]},
        ]
      }
    }
  },

  pmu: {
    profession: "pmu",
    theme: ROSE,
    brand: {
      firm: "Your Studio",
      tagline: "Natural. Honest. Buildable.",
      intro:
        "This isn't a form — it's a conversation. Talk to me like a client just sat in your chair. Tap the mic and say it however it comes out. I'll listen, and once in a while I'll ask one thing back to pull the thread.",
      closing:
        "That's it. Said in your own words, this is what your whole brand voice gets built from — so your content sounds like you, not like every other beauty page.",
    },
    interviewer:
      "a warm, perceptive brand strategist interviewing a permanent-makeup / beauty artist to capture how she really talks, so her content sounds like her",
    phases: [
      { name: "Origin", questions: [
        "How did you end up doing this work? The real story, not the bio.",
        "Tell me about a client moment that reminded you why you do this.",
      ]},
      { name: "The Standard", questions: [
        "What do clients ask for that you flat-out refuse to do? Why?",
        "What would you rather lose money than do?",
        "What does everyone in your industry do that you think is wrong?",
      ]},
      { name: "The Client", questions: [
        "Describe the client you want more of — one real person, not a type.",
        "What is she scared of or embarrassed about when she walks in?",
      ]},
      { name: "The Voice in Action", questions: [
        "A nervous first-timer is in your chair asking for something you know she'll regret. Talk to her — exactly how you'd actually say it.",
        "What do you find yourself saying to clients over and over? Same line, every time?",
      ]},
      { name: "The Output", questions: [
        "What do you want someone to feel after they see your content? Not think — feel.",
        "What makes you cringe when other artists post?",
      ]},
    ],
  },

  coach: {
    profession: "coach",
    theme: SAGE,
    brand: {
      firm: "Your Practice",
      tagline: "Clear. Grounded. Real.",
      intro:
        "Not a form — a conversation. Tap the mic and just talk, the way you'd explain it to someone you trust. I'll listen and occasionally ask one thing back.",
      closing:
        "That's everything. In your own words, this becomes the foundation of your brand voice — so what you publish actually sounds like you.",
    },
    interviewer:
      "a warm, perceptive brand strategist interviewing a coach/consultant to capture how they really talk, so their content sounds like them",
    phases: [
      { name: "Origin", questions: [
        "Why do you do this work? The real reason, not the marketing one.",
        "Tell me about a client breakthrough that reminded you why you do this.",
      ]},
      { name: "The Belief", questions: [
        "What do you believe about your field that most people in it won't say out loud?",
        "What does everyone get wrong that you keep having to correct?",
      ]},
      { name: "The Client", questions: [
        "Who do you most want to work with that you're not reaching yet?",
        "What's happening in their life the moment they decide they need help?",
      ]},
      { name: "The Output", questions: [
        "What do you want someone to feel after they read or watch something you made?",
        "What makes you cringe when others in your space post?",
      ]},
    ],
  },
};

// ── Resolver ──────────────────────────────────────────────────
// 1) Look up the slug in the `clients` table (a real client).
// 2) If found, start from its profession template and apply brand/theme/question overrides.
// 3) If not found, treat the slug itself as a profession key (so /intake/attorney works out of the box).
// 4) Resilient: if the DB isn't configured yet, fall back to templates without crashing.

export async function getConfig(slug) {
  if (!slug) return null;

  let row = null;
  if (process.env.DATABASE_URL) {
    try {
      const { sql } = await import("./db.js");
      const rows = await sql`select * from clients where slug = ${slug} limit 1`;
      row = rows[0] || null;
    } catch (_) {
      row = null; // DB not ready — fall through to templates
    }
  }

  let professionKey = slug;
  let practiceAreaKey = null;

  if (row) {
    professionKey = row.profession;
    practiceAreaKey = row.practice_area;
  } else {
    // Try to parse slug as profession-practiceArea (e.g. attorney-pi)
    const parts = slug.split('-');
    if (parts.length >= 2) {
      const maybeProf = parts[0];
      const maybePA = parts.slice(1).join('-');
      if (
        PROFESSION_TEMPLATES[maybeProf] && 
        PROFESSION_TEMPLATES[maybeProf].practiceAreas && 
        PROFESSION_TEMPLATES[maybeProf].practiceAreas[maybePA]
      ) {
        professionKey = maybeProf;
        practiceAreaKey = maybePA;
      }
    }
  }

  const tmpl = PROFESSION_TEMPLATES[professionKey];
  if (!tmpl) return null;

  // Resolve base configuration
  let interviewer = tmpl.interviewer;
  let phases = tmpl.phases ? [...tmpl.phases] : (tmpl.basePhases ? [...tmpl.basePhases] : []);

  // Apply practice area overrides
  if (practiceAreaKey && tmpl.practiceAreas && tmpl.practiceAreas[practiceAreaKey]) {
    const pa = tmpl.practiceAreas[practiceAreaKey];
    if (pa.interviewer) interviewer = pa.interviewer;
    if (pa.phases) {
      // If we have basePhases, we insert the specific phases in the middle (after Origin)
      // or simply append. For best flow: Origin -> Specifics -> Output.
      if (tmpl.basePhases && tmpl.basePhases.length >= 2) {
        phases = [tmpl.basePhases[0], ...pa.phases, ...tmpl.basePhases.slice(1)];
      } else {
        phases = [...phases, ...pa.phases];
      }
    }
  }

  // Apply client overrides from DB
  if (row) {
    return {
      slug,
      profession: row.profession,
      practice_area: row.practice_area,
      interviewer: interviewer,
      theme: { ...tmpl.theme, ...(row.theme || {}) },
      brand: { ...tmpl.brand, ...(row.brand || {}) },
      phases: row.questions && row.questions.length ? row.questions : phases,
    };
  }

  return { 
    slug, 
    ...tmpl, 
    interviewer,
    phases 
  };
}

export function listProfessions() {
  return Object.keys(PROFESSION_TEMPLATES);
}
