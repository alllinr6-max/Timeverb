const { useState, useMemo, useEffect } = React;

// VERBS and PRONOUNS come from verbs-data.js, loaded before this script.

const TENSES = [
  { key: "past", label: "Past", fr: "Passé", color: "#B23A2E", soft: "#F3DCD8", text: "#5C1E17" },
  { key: "present", label: "Present", fr: "Présent", color: "#2F5C8A", soft: "#D9E4EE", text: "#17324D" },
  { key: "futur", label: "Futur", fr: "Futur", color: "#C3901F", soft: "#F2E4C4", text: "#4F3B0C" },
];

const CREAM = "#F4F0E3";
const INK = "#2B2620";

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---------------------------------------------------------------------------
// Audio: French pronunciation via the browser's Web Speech API
// ---------------------------------------------------------------------------
function speakFrench(text) {
  if (typeof window === "undefined" || !window.speechSynthesis) return false;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "fr-FR";
  utter.rate = 0.88;
  const voices = window.speechSynthesis.getVoices();
  const frVoice = voices.find((v) => v.lang === "fr-FR") || voices.find((v) => v.lang && v.lang.startsWith("fr"));
  if (frVoice) utter.voice = frVoice;
  window.speechSynthesis.speak(utter);
  return true;
}

function SpeakerButton({ text, size = 34 }) {
  const [supported, setSupported] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setSupported(typeof window !== "undefined" && !!window.speechSynthesis);
  }, []);

  const handleClick = (e) => {
    e.stopPropagation();
    const ok = speakFrench(text);
    if (!ok) { setSupported(false); return; }
    setPlaying(true);
    setTimeout(() => setPlaying(false), 900);
  };

  if (!supported) return null;

  return (
    <button
      onClick={handleClick}
      title="Écouter"
      aria-label={"Écouter : " + text}
      style={{
        width: size, height: size, borderRadius: "50%",
        border: "1.5px solid #d8cfb4",
        background: playing ? "#EAE3CE" : "#FFFDF8",
        display: "flex", alignItems: "center", justifyContent: "center",
        cursor: "pointer", flexShrink: 0,
        transition: "background 150ms ease, transform 150ms ease",
        transform: playing ? "scale(1.08)" : "scale(1)",
      }}
    >
      <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24" fill="none">
        <path d="M4 9v6h4l5 5V4L8 9H4z" fill={INK} />
        <path d="M16.5 8.5a5 5 0 0 1 0 7" stroke={INK} strokeWidth="1.8" strokeLinecap="round" opacity={playing ? 1 : 0.55} />
        <path d="M18.5 6a8 8 0 0 1 0 12" stroke={INK} strokeWidth="1.8" strokeLinecap="round" opacity={playing ? 0.85 : 0.3} />
      </svg>
    </button>
  );
}

// Clickable word/phrase: speaks itself on click, subtle hover affordance.
function SpeakableText({ text, style, children }) {
  const [hover, setHover] = useState(false);
  return (
    <span
      onClick={(e) => { e.stopPropagation(); speakFrench(text); }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      title={"Écouter : " + text}
      style={{
        cursor: "pointer",
        borderBottom: hover ? "1.5px dashed currentColor" : "1.5px dashed transparent",
        transition: "border-color 120ms ease",
        ...style,
      }}
    >
      {children || text}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Spaced repetition engine — simplified SM-2, keyed per verb+tense
// (pronoun practice happens inside the card, grading is per verb/tense pair)
// ---------------------------------------------------------------------------
const SRS_STORAGE_KEY = "timeverb_srs_v2";
const DAY_MS = 24 * 60 * 60 * 1000;

function cardKey(verbInf, tenseKey) { return verbInf + ":" + tenseKey; }

function loadSRS() {
  try {
    const raw = window.localStorage.getItem(SRS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) { return {}; }
}
function saveSRS(state) {
  try { window.localStorage.setItem(SRS_STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}
function todayISO() { return new Date().toISOString().slice(0, 10); }

function gradeCard(existing, grade) {
  const card = existing || { ease: 2.5, interval: 0, reps: 0 };
  let ease = card.ease, interval = card.interval, reps = card.reps;

  if (grade === 0) {
    reps = 0; interval = 0; ease = Math.max(1.3, ease - 0.2);
  } else {
    reps += 1;
    if (grade === 1) ease = Math.max(1.3, ease - 0.15);
    if (grade === 3) ease = ease + 0.15;
    if (reps === 1) interval = 1;
    else if (reps === 2) interval = 3;
    else interval = Math.round(interval * ease) || 6;
  }
  const due = new Date(Date.now() + interval * DAY_MS).toISOString().slice(0, 10);
  return { ease: Number(ease.toFixed(2)), interval, reps, due };
}

function buildQueue(srsState) {
  const today = todayISO();
  const all = [];
  VERBS.forEach((v) => {
    ["past", "present", "futur"].forEach((tk) => {
      const key = cardKey(v.inf, tk);
      const rec = srsState[key];
      if (!rec || rec.due <= today) all.push({ verb: v, tenseKey: tk, key, rec: rec || null });
    });
  });
  all.sort((a, b) => {
    const aNew = a.rec ? 0 : 1, bNew = b.rec ? 0 : 1;
    if (aNew !== bNew) return bNew - aNew;
    const aEase = a.rec ? a.rec.ease : 2.5, bEase = b.rec ? b.rec.ease : 2.5;
    return aEase - bEase;
  });
  return all;
}

// ---------------------------------------------------------------------------
// Cloud tense selector
// ---------------------------------------------------------------------------
function Cloud({ tense, active, onClick, small }) {
  const t = TENSES.find((t) => t.key === tense);
  const size = small ? 64 : 92;
  return (
    <button
      onClick={onClick}
      style={{
        border: "none", background: "none", cursor: "pointer", padding: 0,
        display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
        transform: active ? "scale(1.08)" : "scale(1)",
        transition: "transform 220ms cubic-bezier(.34,1.56,.64,1)",
      }}
      aria-pressed={active}
    >
      <svg width={size} height={size * 0.62} viewBox="0 0 100 62">
        <path
          d="M20 45 C6 45 6 26 20 24 C20 10 42 6 50 16 C60 4 82 10 78 26 C94 26 94 45 80 45 Z"
          fill={active ? t.color : CREAM}
          stroke={t.color}
          strokeWidth={active ? 0 : 3}
          style={{ transition: "fill 220ms ease" }}
        />
      </svg>
      <span style={{
        fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: small ? 13 : 15,
        color: active ? t.color : INK, opacity: active ? 1 : 0.55,
      }}>{t.label}</span>
    </button>
  );
}

function btnStyle(primary) {
  return {
    padding: "12px 22px", borderRadius: 999,
    border: primary ? "none" : "1.5px solid #d8cfb4",
    background: primary ? INK : "transparent",
    color: primary ? CREAM : INK,
    fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 14, cursor: "pointer",
  };
}

// ---------------------------------------------------------------------------
// Conjugation table for one verb/tense (all 6 pronouns), each line clickable
// ---------------------------------------------------------------------------
function ConjugationBlock({ verb, tenseKey }) {
  const t = TENSES.find((t) => t.key === tenseKey);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, width: "100%" }}>
      {verb[tenseKey].map((form, i) => (
        <div
          key={i}
          style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "8px 12px", borderRadius: 10, background: t.soft + "80",
          }}
        >
          <SpeakableText text={form} style={{ fontFamily: "'Fraunces', serif", fontSize: 15.5, color: t.text, fontWeight: 600 }} />
          <SpeakerButton text={form} size={26} />
        </div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Flashcards: front = infinitive, back = full 6-pronoun conjugation
// + 3 example sentences, all speakable
// ---------------------------------------------------------------------------
function Flashcards() {
  const [idx, setIdx] = useState(0);
  const [tense, setTense] = useState("present");
  const [flipped, setFlipped] = useState(false);
  const verb = VERBS[idx];
  const t = TENSES.find((t) => t.key === tense);

  const next = () => { setFlipped(false); setIdx((i) => (i + 1) % VERBS.length); };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
      <div
        onClick={() => setFlipped((f) => !f)}
        style={{
          width: "100%", maxWidth: 420, minHeight: 300, borderRadius: 22,
          background: flipped ? t.soft : "#FFFDF8",
          border: "2px solid " + (flipped ? t.color : "#E4DDC8"),
          boxShadow: "0 12px 30px -14px rgba(43,38,32,0.25)",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          gap: 14, cursor: "pointer", padding: 26, textAlign: "center",
          transition: "background 200ms ease, border 200ms ease",
        }}
      >
        {!flipped ? (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ fontFamily: "'Fraunces', serif", fontSize: 40, fontWeight: 600, color: INK }}>{verb.inf}</div>
              <SpeakerButton text={verb.inf} />
            </div>
            <div style={{ fontSize: 15, color: "#87806f", fontStyle: "italic" }}>({verb.en})</div>
            <div style={{ marginTop: 6, fontSize: 12.5, letterSpacing: 1, textTransform: "uppercase", color: "#a39a80" }}>
              tap to reveal · {t.label}
            </div>
          </>
        ) : (
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 14 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ fontSize: 12.5, letterSpacing: 1.5, textTransform: "uppercase", color: t.text, opacity: 0.7, textAlign: "center" }}>{t.fr}</div>
            <ConjugationBlock verb={verb} tenseKey={tense} />
            <div style={{ borderTop: "1px dashed #d8cfb4", marginTop: 4, paddingTop: 12, textAlign: "left" }}>
              <div style={{ fontSize: 11.5, letterSpacing: 1, textTransform: "uppercase", color: "#a39a80", marginBottom: 8 }}>Exemples</div>
              {verb.examples.map((ex, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <SpeakerButton text={ex} size={22} />
                  <SpeakableText text={ex} style={{ fontSize: 13.5, color: INK }} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div style={{ display: "flex", gap: 18 }}>
        {TENSES.map((t) => (
          <Cloud key={t.key} tense={t.key} active={tense === t.key} small onClick={() => { setTense(t.key); }} />
        ))}
      </div>

      <div style={{ display: "flex", gap: 12 }}>
        <button onClick={() => setFlipped((f) => !f)} style={btnStyle(false)}>Flip Card</button>
        <button onClick={next} style={btnStyle(true)}>Next Verb</button>
      </div>
      <div style={{ fontSize: 12, color: "#a39a80" }}>{idx + 1} / {VERBS.length}</div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Time Match game (uses "je" form for the challenge)
// ---------------------------------------------------------------------------
function TimeMatch() {
  const [pool] = useState(() => shuffle(VERBS));
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [answeredTense, setAnsweredTense] = useState(null);

  const item = useMemo(() => {
    const verb = pool[round % pool.length];
    const tenseKeys = ["past", "present", "futur"];
    const correctTense = tenseKeys[Math.floor(Math.random() * 3)];
    return { verb, correctTense, form: verb[correctTense][0] };
  }, [pool, round]);

  const choose = (tenseKey) => {
    if (feedback) return;
    setAnsweredTense(tenseKey);
    if (tenseKey === item.correctTense) { setScore((s) => s + 1); setFeedback("correct"); }
    else setFeedback("wrong");
  };
  const next = () => { setFeedback(null); setAnsweredTense(null); setRound((r) => r + 1); };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
      <div style={{ fontSize: 13, color: "#a39a80", letterSpacing: 1, textTransform: "uppercase" }}>Score: {score} · Round {round + 1}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ fontFamily: "'Fraunces', serif", fontSize: 30, fontWeight: 600, color: INK, textAlign: "center", minHeight: 44 }}>{item.form}</div>
        <SpeakerButton text={item.form} />
      </div>
      <div style={{ fontSize: 13, color: "#87806f" }}>{item.verb.inf} — which tense is this?</div>
      <div style={{ display: "flex", gap: 18 }}>
        {TENSES.map((t) => (<Cloud key={t.key} tense={t.key} active={answeredTense === t.key} onClick={() => choose(t.key)} />))}
      </div>
      {feedback && (
        <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 14, color: feedback === "correct" ? "#2F6B3E" : "#B23A2E" }}>
          {feedback === "correct" ? "Correct !" : "Not quite — that's " + TENSES.find((t) => t.key === item.correctTense).fr + "."}
        </div>
      )}
      {feedback && (<button onClick={next} style={btnStyle(true)}>Next</button>)}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Fill in the blank quiz (uses "je" form)
// ---------------------------------------------------------------------------
function FillBlank() {
  const [pool] = useState(() => shuffle(VERBS));
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);

  const item = useMemo(() => {
    const verb = pool[round % pool.length];
    const tenseKeys = ["past", "present", "futur"];
    const correctTense = tenseKeys[Math.floor(Math.random() * 3)];
    const correctForm = verb[correctTense][0];
    const distractors = shuffle(pool.filter((v) => v.inf !== verb.inf)).slice(0, 3).map((v) => v[correctTense][0]);
    const options = shuffle([correctForm, ...distractors]);
    return { verb, correctTense, correctForm, options };
  }, [pool, round]);

  const choose = (opt) => { if (selected) return; setSelected(opt); if (opt === item.correctForm) setScore((s) => s + 1); };
  const next = () => { setSelected(null); setRound((r) => r + 1); };
  const t = TENSES.find((t) => t.key === item.correctTense);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
      <div style={{ fontSize: 13, color: "#a39a80", letterSpacing: 1, textTransform: "uppercase" }}>Score: {score} · Round {round + 1}</div>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 12.5, letterSpacing: 1.5, textTransform: "uppercase", color: t.text }}>{t.fr}</div>
        <div style={{ fontFamily: "'Fraunces', serif", fontSize: 26, fontWeight: 600, color: INK, marginTop: 4 }}>
          {item.verb.inf} <span style={{ fontSize: 15, color: "#87806f", fontWeight: 400 }}>({item.verb.en})</span>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, width: "100%", maxWidth: 380 }}>
        {item.options.map((opt, i) => {
          const isCorrect = opt === item.correctForm;
          const isPicked = selected === opt;
          let bg = "#FFFDF8", border = "#E4DDC8", color = INK;
          if (selected) {
            if (isCorrect) { bg = "#E4F0E6"; border = "#2F6B3E"; color = "#2F6B3E"; }
            else if (isPicked) { bg = "#F3DCD8"; border = "#B23A2E"; color = "#B23A2E"; }
          }
          return (
            <button key={i} onClick={() => choose(opt)} style={{
              padding: "14px 10px", borderRadius: 14, border: "1.5px solid " + border, background: bg, color,
              fontFamily: "'Fraunces', serif", fontSize: 16, fontWeight: 600, cursor: selected ? "default" : "pointer",
            }}>{opt}</button>
          );
        })}
      </div>
      {selected && (<button onClick={next} style={btnStyle(true)}>Next</button>)}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Review (SRS)
// ---------------------------------------------------------------------------
const GRADES = [
  { grade: 0, label: "Again", sub: "< 10 min", color: "#B23A2E" },
  { grade: 1, label: "Hard", sub: "shorter", color: "#C3901F" },
  { grade: 2, label: "Good", sub: "on track", color: "#2F5C8A" },
  { grade: 3, label: "Easy", sub: "longer", color: "#2F6B3E" },
];

function Review() {
  const [srs, setSrs] = useState(() => loadSRS());
  const [queue, setQueue] = useState(() => buildQueue(loadSRS()));
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [sessionDone, setSessionDone] = useState(0);
  const totalDue = queue.length;
  const current = queue[pos];

  const handleGrade = (grade) => {
    if (!current) return;
    const updated = gradeCard(current.rec, grade);
    const nextSrs = { ...srs, [current.key]: updated };
    setSrs(nextSrs); saveSRS(nextSrs);
    setSessionDone((n) => n + 1);
    setFlipped(false);
    setPos((p) => p + 1);
  };

  const t = current ? TENSES.find((t) => t.key === current.tenseKey) : null;

  if (!current) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, padding: "30px 0" }}>
        <div style={{ fontFamily: "'Fraunces', serif", fontSize: 24, fontWeight: 600, color: INK, textAlign: "center" }}>
          {sessionDone > 0 ? "All caught up ✓" : "Nothing due right now"}
        </div>
        <div style={{ fontSize: 13.5, color: "#87806f", textAlign: "center", maxWidth: 280 }}>
          {sessionDone > 0
            ? "You reviewed " + sessionDone + " card" + (sessionDone === 1 ? "" : "s") + ". New cards will surface as they come due."
            : "Come back later, or reset progress below to practice everything again."}
        </div>
        <button onClick={() => {
          const fresh = {}; saveSRS(fresh); setSrs(fresh); setQueue(buildQueue(fresh)); setPos(0); setSessionDone(0);
        }} style={btnStyle(false)}>Reset all progress</button>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
      <div style={{ fontSize: 13, color: "#a39a80", letterSpacing: 1, textTransform: "uppercase" }}>Due today: {totalDue - pos} remaining</div>
      <div
        onClick={() => setFlipped((f) => !f)}
        style={{
          width: "100%", maxWidth: 420, minHeight: 240, borderRadius: 22,
          background: flipped ? t.soft : "#FFFDF8",
          border: "2px solid " + (flipped ? t.color : "#E4DDC8"),
          boxShadow: "0 12px 30px -14px rgba(43,38,32,0.25)",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          gap: 12, cursor: "pointer", padding: 26, textAlign: "center",
        }}
      >
        <div style={{ fontSize: 12.5, letterSpacing: 1.5, textTransform: "uppercase", color: "#a39a80" }}>{t.fr}</div>
        {!flipped ? (
          <>
            <div style={{ fontFamily: "'Fraunces', serif", fontSize: 32, fontWeight: 600, color: INK }}>{current.verb.inf}</div>
            <div style={{ fontSize: 14, color: "#87806f", fontStyle: "italic" }}>({current.verb.en})</div>
            <div style={{ marginTop: 10, fontSize: 12, color: "#a39a80" }}>tap to reveal</div>
          </>
        ) : (
          <div style={{ width: "100%" }} onClick={(e) => e.stopPropagation()}>
            <ConjugationBlock verb={current.verb} tenseKey={current.tenseKey} />
          </div>
        )}
      </div>
      {!flipped ? (
        <button onClick={() => setFlipped(true)} style={btnStyle(true)}>Show Answer</button>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, width: "100%", maxWidth: 380 }}>
          {GRADES.map((g) => (
            <button key={g.grade} onClick={() => handleGrade(g.grade)} style={{
              padding: "12px 8px", borderRadius: 14, border: "1.5px solid " + g.color + "55",
              background: g.color + "14", color: g.color, fontFamily: "'Inter', sans-serif",
              fontWeight: 700, fontSize: 13.5, cursor: "pointer", display: "flex", flexDirection: "column", gap: 2,
            }}>
              {g.label}<span style={{ fontSize: 10.5, fontWeight: 500, opacity: 0.75 }}>{g.sub}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Full Table — verb list, click a verb to expand full conjugation + examples,
// every word/phrase is clickable-to-speak.
// ---------------------------------------------------------------------------
function TableView() {
  const [openInf, setOpenInf] = useState(null);
  const [tenseFilter, setTenseFilter] = useState("present");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 6 }}>
        {TENSES.map((t) => (
          <button key={t.key} onClick={() => setTenseFilter(t.key)} style={{
            padding: "6px 14px", borderRadius: 999, border: "1.5px solid " + (tenseFilter === t.key ? t.color : "#E4DDC8"),
            background: tenseFilter === t.key ? t.soft : "transparent", color: tenseFilter === t.key ? t.text : "#8a8266",
            fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 12.5, cursor: "pointer",
          }}>{t.label}</button>
        ))}
      </div>

      {VERBS.map((v) => {
        const isOpen = openInf === v.inf;
        const t = TENSES.find((t) => t.key === tenseFilter);
        return (
          <div key={v.inf} style={{ border: "1px solid #E4DDC8", borderRadius: 14, overflow: "hidden", background: "rgba(255,253,248,0.6)" }}>
            <div
              onClick={() => setOpenInf(isOpen ? null : v.inf)}
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", cursor: "pointer" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <SpeakableText text={v.inf} style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 16, color: INK }} />
                <span style={{ fontSize: 12, color: "#a39a80" }}>({v.en})</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <SpeakableText text={v[tenseFilter][0]} style={{ fontSize: 13.5, color: t.text }} />
                <SpeakerButton text={v[tenseFilter][0]} size={24} />
                <span style={{ fontSize: 12, color: "#a39a80", transform: isOpen ? "rotate(180deg)" : "none", display: "inline-block", transition: "transform 150ms ease" }}>▾</span>
              </div>
            </div>
            {isOpen && (
              <div style={{ padding: "0 14px 16px", display: "flex", flexDirection: "column", gap: 14 }}>
                <ConjugationBlock verb={v} tenseKey={tenseFilter} />
                <div>
                  <div style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: "#a39a80", marginBottom: 6 }}>Exemples</div>
                  {v.examples.map((ex, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
                      <SpeakerButton text={ex} size={22} />
                      <SpeakableText text={ex} style={{ fontSize: 13, color: INK }} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// App shell
// ---------------------------------------------------------------------------
const TABS = [
  { key: "flash", label: "Flashcards" },
  { key: "review", label: "Review" },
  { key: "match", label: "Time Match" },
  { key: "blank", label: "Fill Blank" },
  { key: "table", label: "Full Table" },
];

function InstallBanner() {
  const [promptEvent, setPromptEvent] = useState(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const onPrompt = (e) => { e.preventDefault(); setPromptEvent(e); };
    const onInstalled = () => setInstalled(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (!promptEvent || installed) return null;

  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10,
      background: "#2B2620", color: CREAM, borderRadius: 14, padding: "10px 14px", marginBottom: 18, fontSize: 13,
    }}>
      <span>Install TimeVerb for offline access</span>
      <button
        onClick={async () => { promptEvent.prompt(); await promptEvent.userChoice; setPromptEvent(null); }}
        style={{ background: CREAM, color: INK, border: "none", borderRadius: 999, padding: "6px 14px", fontWeight: 700, fontSize: 12.5, cursor: "pointer" }}
      >Install</button>
    </div>
  );
}

function TimeVerbApp() {
  const [tab, setTab] = useState("flash");

  return (
    <div style={{
      minHeight: "100vh", background: "linear-gradient(180deg, " + CREAM + " 0%, #EFEADA 100%)",
      fontFamily: "'Inter', sans-serif", display: "flex", justifyContent: "center", padding: "36px 16px 60px",
    }}>
      <div style={{ width: "100%", maxWidth: 440 }}>
        <InstallBanner />
        <header style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 10 }}>
            {TENSES.map((t) => (<div key={t.key} style={{ width: 10, height: 10, borderRadius: "50%", background: t.color, opacity: 0.85 }} />))}
          </div>
          <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 34, fontWeight: 700, color: INK, margin: 0, letterSpacing: -0.5 }}>TimeVerb</h1>
          <p style={{ color: "#87806f", fontSize: 13.5, marginTop: 4 }}>travel through French tense, one cloud at a time</p>
        </header>

        <nav style={{ display: "flex", gap: 6, background: "#EAE3CE", borderRadius: 14, padding: 5, marginBottom: 26, overflowX: "auto" }}>
          {TABS.map((tb) => (
            <button key={tb.key} onClick={() => setTab(tb.key)} style={{
              flex: "1 0 auto", border: "none", borderRadius: 10, padding: "9px 10px", fontSize: 12.5, fontWeight: 600,
              fontFamily: "'Inter', sans-serif", cursor: "pointer", whiteSpace: "nowrap",
              background: tab === tb.key ? "#FFFDF8" : "transparent", color: tab === tb.key ? INK : "#8a8266",
              boxShadow: tab === tb.key ? "0 2px 8px -2px rgba(43,38,32,0.2)" : "none", transition: "all 160ms ease",
            }}>{tb.label}</button>
          ))}
        </nav>

        <main style={{ background: "rgba(255,253,248,0.55)", border: "1px solid #E4DDC8", borderRadius: 24, padding: "30px 22px" }}>
          {tab === "flash" && <Flashcards />}
          {tab === "review" && <Review />}
          {tab === "match" && <TimeMatch />}
          {tab === "blank" && <FillBlank />}
          {tab === "table" && <TableView />}
        </main>

        <footer style={{ textAlign: "center", marginTop: 24, fontSize: 12, color: "#a39a80" }}>30 verbs · all pronouns · Past · Present · Futur</footer>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<TimeVerbApp />);
