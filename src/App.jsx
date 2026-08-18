import { useState, useEffect } from "react";

const CATEGORIES = ["Work", "Health", "Learning", "Money", "Personal"];
const PRIORITIES = ["High", "Medium", "Low"];
const STATUSES = ["Not Started", "In Progress", "Completed", "On Hold"];
const TIMEFRAMES = ["Today", "This Week", "This Month", "Custom"];

const QUOTES = [
  "Big goals start with one brave step. 💪",
  "Progress beats perfection every time. ✨",
  "You're closer than you think. Keep going! 🚀",
  "Small wins stack into big victories. 🏆",
  "Today's effort is tomorrow's result. 🔥",
];

const PRIORITY_CONFIG = {
  High:   { gradient: "linear-gradient(135deg, #ff6b35, #ff3d71)", color: "#ff6b35", bg: "rgba(255,107,53,0.15)", icon: "🔥", border: "rgba(255,107,53,0.5)" },
  Medium: { gradient: "linear-gradient(135deg, #00d4ff, #0099cc)", color: "#00d4ff", bg: "rgba(0,212,255,0.12)", icon: "⚡", border: "rgba(0,212,255,0.4)" },
  Low:    { gradient: "linear-gradient(135deg, #a78bfa, #7c3aed)", color: "#a78bfa", bg: "rgba(167,139,250,0.12)", icon: "🌙", border: "rgba(167,139,250,0.35)" },
};

const STATUS_CONFIG = {
  "Not Started": { color: "#94a3b8", bg: "rgba(148,163,184,0.12)", icon: "○" },
  "In Progress":  { color: "#00d4ff", bg: "rgba(0,212,255,0.12)", icon: "◐" },
  "Completed":    { color: "#00e676", bg: "rgba(0,230,118,0.12)", icon: "●" },
  "On Hold":      { color: "#ffd60a", bg: "rgba(255,214,10,0.12)", icon: "⏸" },
};

const CAT_CONFIG = {
  Work:     { icon: "💼", color: "#00d4ff" },
  Health:   { icon: "❤️", color: "#ff6b9d" },
  Learning: { icon: "📚", color: "#a78bfa" },
  Money:    { icon: "💰", color: "#00e676" },
  Personal: { icon: "⭐", color: "#ffd60a" },
};

function generateId() { return Date.now().toString(36) + Math.random().toString(36).slice(2); }
function today() { return new Date().toISOString().split("T")[0]; }

function Bokeh() {
  const orbs = [
    { top: "8%",  left: "15%", size: 220, color: "rgba(0,212,255,0.07)",   anim: "float1" },
    { top: "40%", left: "65%", size: 280, color: "rgba(167,139,250,0.07)", anim: "float2" },
    { top: "65%", left: "10%", size: 240, color: "rgba(255,107,53,0.06)",  anim: "float3" },
    { top: "20%", left: "70%", size: 180, color: "rgba(0,230,118,0.05)",   anim: "float2" },
    { top: "75%", left: "55%", size: 200, color: "rgba(0,212,255,0.05)",   anim: "float1" },
  ];
  const dots = [
    { top: "18%", left: "30%", color: "#00d4ff" },
    { top: "45%", left: "80%", color: "#a78bfa" },
    { top: "70%", left: "25%", color: "#ff6b35" },
    { top: "30%", left: "55%", color: "#00e676" },
    { top: "82%", left: "70%", color: "#ff6b9d" },
    { top: "12%", left: "75%", color: "#00d4ff" },
    { top: "58%", left: "45%", color: "#a78bfa" },
    { top: "90%", left: "20%", color: "#ffd60a" },
  ];
  return (
    <div style={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
      {orbs.map((o, i) => (
        <div key={i} style={{ position: "absolute", top: o.top, left: o.left, width: o.size, height: o.size, borderRadius: "50%", background: `radial-gradient(circle, ${o.color} 0%, transparent 70%)`, transform: "translate(-50%,-50%)", animation: `${o.anim} ${8 + i * 2}s ease-in-out infinite` }} />
      ))}
      {dots.map((d, i) => (
        <div key={i} style={{ position: "absolute", top: d.top, left: d.left, width: 5, height: 5, borderRadius: "50%", background: d.color, transform: "translate(-50%,-50%)", boxShadow: `0 0 12px ${d.color}, 0 0 4px ${d.color}`, animation: `pulse ${3 + i * 0.5}s ease-in-out infinite`, animationDelay: `${i * 0.3}s` }} />
      ))}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 30%, rgba(6,11,20,0.5) 100%)" }} />
    </div>
  );
}

function ProgressRing({ value, size = 52, stroke = 5, color = "#00d4ff" }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)", flexShrink: 0 }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={stroke} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset}
        style={{ transition: "stroke-dashoffset 0.6s cubic-bezier(.4,0,.2,1)", filter: `drop-shadow(0 0 6px ${color})` }} />
    </svg>
  );
}

function Celebration({ onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 3200); return () => clearTimeout(t); }, []);
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", pointerEvents: "none", background: "radial-gradient(ellipse, rgba(0,230,118,0.18) 0%, transparent 65%)" }}>
      <div style={{ fontSize: 72, animation: "popIn 0.5s cubic-bezier(.175,.885,.32,1.275)" }}>🎉</div>
      <div style={{ marginTop: 16, fontSize: 28, fontWeight: 800, color: "#00e676", fontFamily: "'Nunito', sans-serif", letterSpacing: -0.5 }}>Goal Crushed!</div>
      <div style={{ marginTop: 6, fontSize: 16, color: "rgba(255,255,255,0.6)", fontFamily: "'Nunito', sans-serif" }}>You're on fire! Keep going 🔥</div>
      {Array.from({ length: 24 }).map((_, i) => (
        <div key={i} style={{ position: "fixed", left: `${Math.random() * 100}%`, top: "-20px", width: 10, height: 10, borderRadius: Math.random() > 0.5 ? "50%" : 2, background: ["#ff6b35","#00d4ff","#00e676","#ffd60a","#ff6b9d","#a78bfa"][i % 6], animation: `fall ${1.5 + Math.random() * 2}s ease-in forwards`, animationDelay: `${Math.random() * 0.6}s` }} />
      ))}
    </div>
  );
}

const inputBase = {
  width: "100%", background: "rgba(255,255,255,0.07)", border: "1.5px solid rgba(255,255,255,0.12)",
  borderRadius: 14, padding: "13px 16px", color: "#ffffff", fontFamily: "'Nunito', sans-serif",
  fontSize: 15, fontWeight: 600, outline: "none", boxSizing: "border-box",
};
const labelBase = { display: "block", fontSize: 12, fontWeight: 800, color: "rgba(255,255,255,0.45)", fontFamily: "'Nunito', sans-serif", marginBottom: 8, letterSpacing: 0.5, textTransform: "uppercase" };

function GoalCard({ goal, onOpen }) {
  const pc = PRIORITY_CONFIG[goal.priority];
  const sc = STATUS_CONFIG[goal.status];
  const cc = CAT_CONFIG[goal.category];

  return (
    <div onClick={onOpen} style={{
      background: "rgba(255,255,255,0.05)", border: "1.5px solid rgba(255,255,255,0.1)",
      borderRadius: 22, padding: "18px 20px", cursor: "pointer",
      transition: "all 0.25s cubic-bezier(.4,0,.2,1)",
      backdropFilter: "blur(20px)", position: "relative", overflow: "hidden",
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.borderColor = pc.border; e.currentTarget.style.boxShadow = `0 16px 40px ${pc.bg}`; }}
    onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.boxShadow = ""; }}>

      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: pc.gradient, borderRadius: "22px 22px 0 0" }} />

      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ position: "relative", flexShrink: 0 }}>
          <ProgressRing value={goal.progress} size={54} color={pc.color} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 11, fontWeight: 900, color: pc.color, fontFamily: "'Nunito', sans-serif" }}>{goal.progress}%</span>
          </div>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#ffffff", fontFamily: "'Nunito', sans-serif", marginBottom: 8, lineHeight: 1.3 }}>{goal.title}</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <span style={{ fontSize: 12, fontWeight: 700, padding: "3px 11px", borderRadius: 20, background: pc.bg, color: pc.color, fontFamily: "'Nunito', sans-serif" }}>{pc.icon} {goal.priority}</span>
            <span style={{ fontSize: 12, fontWeight: 700, padding: "3px 11px", borderRadius: 20, background: sc.bg, color: sc.color, fontFamily: "'Nunito', sans-serif" }}>{sc.icon} {goal.status}</span>
            <span style={{ fontSize: 12, fontWeight: 700, padding: "3px 11px", borderRadius: 20, background: "rgba(255,255,255,0.06)", color: cc.color, fontFamily: "'Nunito', sans-serif" }}>{cc.icon} {goal.category}</span>
          </div>
          {goal.dueDate && <div style={{ marginTop: 6, fontSize: 12, color: "rgba(255,255,255,0.38)", fontFamily: "'Nunito', sans-serif", fontWeight: 600 }}>📅 Due {goal.dueDate}</div>}
        </div>
      </div>

      <div style={{ marginTop: 14, height: 7, background: "rgba(255,255,255,0.07)", borderRadius: 8, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${goal.progress}%`, background: pc.gradient, borderRadius: 8, transition: "width 0.6s ease", boxShadow: `0 0 12px ${pc.color}55` }} />
      </div>
    </div>
  );
}

function CreateGoal({ onSave, onCancel }) {
  const [form, setForm] = useState({ title: "", category: "Work", timeframe: "This Week", priority: "Medium", motivationText: "", dueDate: "", subTasks: [], status: "Not Started", progress: 0 });
  const [newSubTask, setNewSubTask] = useState("");
  const [quickMode, setQuickMode] = useState(true);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const addSubTask = () => {
    if (!newSubTask.trim()) return;
    set("subTasks", [...form.subTasks, { id: generateId(), text: newSubTask.trim(), done: false }]);
    setNewSubTask("");
  };

  return (
    <div style={{ maxWidth: 560, margin: "0 auto", padding: "0 0 40px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
        <button onClick={onCancel} style={{ background: "rgba(255,255,255,0.08)", border: "1.5px solid rgba(255,255,255,0.12)", color: "#fff", borderRadius: 12, padding: "9px 18px", cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 700 }}>← Back</button>
        <h2 style={{ color: "#fff", fontFamily: "'Nunito', sans-serif", fontSize: 24, fontWeight: 900, margin: 0 }}>New Goal 🎯</h2>
      </div>

      <div style={{ display: "flex", gap: 6, marginBottom: 26, background: "rgba(255,255,255,0.05)", padding: 5, borderRadius: 16 }}>
        {["Quick Add", "Full Details"].map(m => {
          const active = m === "Quick Add" ? quickMode : !quickMode;
          return (
            <button key={m} onClick={() => setQuickMode(m === "Quick Add")} style={{ flex: 1, padding: "11px", borderRadius: 12, border: "none", background: active ? "rgba(255,255,255,0.12)" : "transparent", color: active ? "#fff" : "rgba(255,255,255,0.35)", fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 800, cursor: "pointer", transition: "all 0.2s" }}>
              {m}
            </button>
          );
        })}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div>
          <label style={labelBase}>Goal Title *</label>
          <input value={form.title} onChange={e => set("title", e.target.value)} placeholder="What do you want to achieve?" style={inputBase} />
        </div>

        <div>
          <label style={labelBase}>Priority</label>
          <div style={{ display: "flex", gap: 10 }}>
            {PRIORITIES.map(p => {
              const pc = PRIORITY_CONFIG[p];
              const active = form.priority === p;
              return (
                <button key={p} onClick={() => set("priority", p)} style={{ flex: 1, padding: "13px 8px", borderRadius: 16, border: `2px solid ${active ? pc.color : "rgba(255,255,255,0.1)"}`, background: active ? pc.bg : "transparent", color: active ? pc.color : "rgba(255,255,255,0.4)", fontFamily: "'Nunito', sans-serif", fontSize: 14, fontWeight: 800, cursor: "pointer", transition: "all 0.2s" }}>
                  <div style={{ fontSize: 22, marginBottom: 3 }}>{pc.icon}</div>{p}
                </button>
              );
            })}
          </div>
        </div>

        {!quickMode && (<>
          <div>
            <label style={labelBase}>Category</label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {CATEGORIES.map(c => {
                const cc = CAT_CONFIG[c];
                const active = form.category === c;
                return (
                  <button key={c} onClick={() => set("category", c)} style={{ padding: "9px 18px", borderRadius: 22, border: `2px solid ${active ? cc.color : "rgba(255,255,255,0.1)"}`, background: active ? `${cc.color}18` : "transparent", color: active ? cc.color : "rgba(255,255,255,0.4)", fontFamily: "'Nunito', sans-serif", fontSize: 14, fontWeight: 800, cursor: "pointer", transition: "all 0.2s" }}>
                    {cc.icon} {c}
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ flex: 1 }}>
              <label style={labelBase}>Timeframe</label>
              <select value={form.timeframe} onChange={e => set("timeframe", e.target.value)} style={inputBase}>
                {TIMEFRAMES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            {form.timeframe === "Custom" && (
              <div style={{ flex: 1 }}>
                <label style={labelBase}>Due Date</label>
                <input type="date" value={form.dueDate} onChange={e => set("dueDate", e.target.value)} style={inputBase} />
              </div>
            )}
          </div>

          <div>
            <label style={labelBase}>Why does this matter?</label>
            <textarea value={form.motivationText} onChange={e => set("motivationText", e.target.value)} placeholder="Your reason will fuel you on tough days..." rows={3} style={{ ...inputBase, resize: "vertical" }} />
          </div>

          <div>
            <label style={labelBase}>Subtasks / Steps</label>
            <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
              <input value={newSubTask} onChange={e => setNewSubTask(e.target.value)} onKeyDown={e => e.key === "Enter" && addSubTask()} placeholder="Add a step..." style={{ ...inputBase, flex: 1 }} />
              <button onClick={addSubTask} style={{ background: "linear-gradient(135deg, #00d4ff, #0099cc)", border: "none", color: "#fff", borderRadius: 14, padding: "0 20px", cursor: "pointer", fontSize: 24, fontWeight: 700 }}>+</button>
            </div>
            {form.subTasks.map(st => (
              <div key={st.id} style={{ display: "flex", gap: 10, alignItems: "center", padding: "10px 14px", background: "rgba(255,255,255,0.05)", borderRadius: 12, marginBottom: 6 }}>
                <span style={{ color: "#00d4ff", fontSize: 16 }}>→</span>
                <span style={{ color: "#e2e8f0", fontFamily: "'Nunito', sans-serif", fontSize: 14, fontWeight: 600, flex: 1 }}>{st.text}</span>
                <button onClick={() => set("subTasks", form.subTasks.filter(x => x.id !== st.id))} style={{ background: "none", border: "none", color: "#ff6b9d", cursor: "pointer", fontSize: 20 }}>×</button>
              </div>
            ))}
          </div>
        </>)}
      </div>

      <button onClick={() => { if (form.title.trim()) onSave(form); }} style={{ marginTop: 28, width: "100%", padding: "17px", borderRadius: 18, background: "linear-gradient(135deg, #ff6b35, #ff3d71)", border: "none", color: "#fff", fontFamily: "'Nunito', sans-serif", fontSize: 17, fontWeight: 900, cursor: "pointer", boxShadow: "0 10px 34px rgba(255,107,53,0.4)", letterSpacing: 0.3 }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
        onMouseLeave={e => e.currentTarget.style.transform = ""}>
        🚀 Launch Goal!
      </button>
    </div>
  );
}

function GoalDetail({ goal, onUpdate, onBack, onDelete }) {
  const [progress, setProgress] = useState(goal.progress);
  const [status, setStatus] = useState(goal.status);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);
  const pc = PRIORITY_CONFIG[goal.priority];

  const handleSave = () => {
    const updates = { ...goal, progress, status, history: [...(goal.history || []), { date: today(), status, progress, note: note || undefined }] };
    onUpdate(updates);
    setNote("");
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ maxWidth: 560, margin: "0 auto", padding: "0 0 40px" }}>
      <div style={{ display: "flex", gap: 10, marginBottom: 28, alignItems: "center" }}>
        <button onClick={onBack} style={{ background: "rgba(255,255,255,0.08)", border: "1.5px solid rgba(255,255,255,0.12)", color: "#fff", borderRadius: 12, padding: "9px 18px", cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 700 }}>← Back</button>
        <div style={{ flex: 1 }} />
        <button onClick={onDelete} style={{ background: "rgba(255,61,113,0.12)", border: "1.5px solid rgba(255,61,113,0.3)", color: "#ff3d71", borderRadius: 12, padding: "9px 18px", cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 700 }}>Delete</button>
      </div>

      <div style={{ background: "rgba(255,255,255,0.05)", border: `1.5px solid ${pc.border}`, borderRadius: 24, padding: "28px 24px", marginBottom: 20, textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: pc.gradient }} />
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
          <div style={{ position: "relative" }}>
            <ProgressRing value={progress} size={96} stroke={7} color={pc.color} />
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 20, fontWeight: 900, color: pc.color, fontFamily: "'Nunito', sans-serif" }}>{progress}%</span>
            </div>
          </div>
        </div>
        <h2 style={{ color: "#fff", fontFamily: "'Nunito', sans-serif", fontSize: 22, fontWeight: 900, margin: "0 0 14px", lineHeight: 1.3 }}>{goal.title}</h2>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
          <span style={{ padding: "5px 14px", borderRadius: 20, background: pc.bg, color: pc.color, fontFamily: "'Nunito', sans-serif", fontSize: 13, fontWeight: 700 }}>{pc.icon} {goal.priority}</span>
          <span style={{ padding: "5px 14px", borderRadius: 20, background: STATUS_CONFIG[status].bg, color: STATUS_CONFIG[status].color, fontFamily: "'Nunito', sans-serif", fontSize: 13, fontWeight: 700 }}>{STATUS_CONFIG[status].icon} {status}</span>
        </div>
      </div>

      {goal.motivationText && (
        <div style={{ background: "rgba(167,139,250,0.1)", border: "1.5px solid rgba(167,139,250,0.25)", borderRadius: 18, padding: "16px 20px", marginBottom: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: "#a78bfa", fontFamily: "'Nunito', sans-serif", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>💜 Why This Matters</div>
          <p style={{ color: "#e2e8f0", fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 600, margin: 0, lineHeight: 1.7 }}>{goal.motivationText}</p>
        </div>
      )}

      <div style={{ background: "rgba(255,255,255,0.05)", border: "1.5px solid rgba(255,255,255,0.1)", borderRadius: 22, padding: "22px", marginBottom: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: "rgba(255,255,255,0.45)", fontFamily: "'Nunito', sans-serif", marginBottom: 16, textTransform: "uppercase", letterSpacing: 0.5 }}>Update Progress</div>

        <div style={{ marginBottom: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 700, color: "rgba(255,255,255,0.7)" }}>Progress</span>
            <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 18, fontWeight: 900, color: pc.color }}>{progress}%</span>
          </div>
          <input type="range" min={0} max={100} value={progress} onChange={e => setProgress(+e.target.value)} style={{ width: "100%", accentColor: pc.color, cursor: "pointer" }} />
        </div>

        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: "rgba(255,255,255,0.45)", fontFamily: "'Nunito', sans-serif", marginBottom: 10, textTransform: "uppercase", letterSpacing: 0.5 }}>Status</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {STATUSES.map(s => {
              const sc2 = STATUS_CONFIG[s];
              const active = status === s;
              return (
                <button key={s} onClick={() => setStatus(s)} style={{ padding: "11px 8px", borderRadius: 14, border: `2px solid ${active ? sc2.color : "rgba(255,255,255,0.08)"}`, background: active ? sc2.bg : "transparent", color: active ? sc2.color : "rgba(255,255,255,0.4)", fontFamily: "'Nunito', sans-serif", fontSize: 13, fontWeight: 800, cursor: "pointer", transition: "all 0.2s" }}>
                  {sc2.icon} {s}
                </button>
              );
            })}
          </div>
        </div>

        <textarea value={note} onChange={e => setNote(e.target.value)} placeholder="Add a quick note... (optional)" rows={2} style={{ ...inputBase, resize: "none", marginBottom: 14 }} />

        {/* Save button with animation */}
        <div style={{ position: "relative" }}>
          <button
            onClick={handleSave}
            disabled={saved}
            style={{
              width: "100%", padding: "14px", borderRadius: 16, border: "none",
              background: saved
                ? "linear-gradient(135deg, #00e676, #00b35a)"
                : "linear-gradient(135deg, #00d4ff, #0099cc)",
              color: "#fff", fontFamily: "'Nunito', sans-serif", fontSize: 16,
              fontWeight: 900, cursor: saved ? "default" : "pointer",
              boxShadow: saved ? "0 6px 24px rgba(0,230,118,0.45)" : "0 6px 24px rgba(0,212,255,0.35)",
              transition: "all 0.4s cubic-bezier(.4,0,.2,1)",
              transform: saved ? "scale(1.03)" : "scale(1)",
              animation: saved ? "savePulse 0.4s cubic-bezier(.4,0,.2,1)" : "none",
            }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8, transition: "all 0.3s" }}>
              {saved ? (
                <>
                  <span style={{ fontSize: 20, animation: "checkPop 0.35s cubic-bezier(.175,.885,.32,1.275)" }}>✅</span>
                  Saved!
                </>
              ) : (
                <> ✅ Save Update </>
              )}
            </span>
          </button>

          {/* Ripple particles on save */}
          {saved && (
            <div style={{ position: "absolute", inset: 0, pointerEvents: "none", borderRadius: 16, overflow: "hidden" }}>
              {[...Array(6)].map((_, i) => (
                <div key={i} style={{
                  position: "absolute",
                  width: 8, height: 8, borderRadius: "50%",
                  background: "#00e676",
                  left: `${15 + i * 14}%`, top: "50%",
                  animation: `particleBurst 0.6s ease-out forwards`,
                  animationDelay: `${i * 0.05}s`,
                  opacity: 0,
                }} />
              ))}
            </div>
          )}
        </div>
      </div>

      {goal.subTasks?.length > 0 && (
        <div style={{ background: "rgba(255,255,255,0.05)", border: "1.5px solid rgba(255,255,255,0.1)", borderRadius: 22, padding: "22px", marginBottom: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: "rgba(255,255,255,0.45)", fontFamily: "'Nunito', sans-serif", marginBottom: 14, textTransform: "uppercase", letterSpacing: 0.5 }}>📋 Checkpoints</div>
          {goal.subTasks.map(st => (
            <div key={st.id} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
              <button onClick={() => onUpdate({ ...goal, subTasks: goal.subTasks.map(x => x.id === st.id ? { ...x, done: !x.done } : x) })}
                style={{ width: 24, height: 24, borderRadius: "50%", border: `2px solid ${st.done ? "#00e676" : "rgba(255,255,255,0.2)"}`, background: st.done ? "rgba(0,230,118,0.15)" : "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                {st.done && <span style={{ color: "#00e676", fontSize: 13, fontWeight: 900 }}>✓</span>}
              </button>
              <span style={{ color: st.done ? "rgba(255,255,255,0.3)" : "#e2e8f0", fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 600, textDecoration: st.done ? "line-through" : "none" }}>{st.text}</span>
            </div>
          ))}
        </div>
      )}

      {goal.history?.length > 0 && (
        <div style={{ background: "rgba(255,255,255,0.05)", border: "1.5px solid rgba(255,255,255,0.1)", borderRadius: 22, padding: "22px" }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: "rgba(255,255,255,0.45)", fontFamily: "'Nunito', sans-serif", marginBottom: 14, textTransform: "uppercase", letterSpacing: 0.5 }}>📅 History</div>
          {[...goal.history].reverse().slice(0, 5).map((h, i) => (
            <div key={i} style={{ display: "flex", gap: 12, padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", alignItems: "center" }}>
              <span style={{ color: "rgba(255,255,255,0.3)", fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 700, minWidth: 88 }}>{h.date}</span>
              <span style={{ color: STATUS_CONFIG[h.status]?.color || "#fff", fontFamily: "'Nunito', sans-serif", fontSize: 13, fontWeight: 700 }}>{h.status}</span>
              <span style={{ background: "rgba(255,255,255,0.08)", color: "#fff", fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 800, padding: "2px 10px", borderRadius: 8 }}>{h.progress}%</span>
              {h.note && <span style={{ color: "rgba(255,255,255,0.38)", fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 600 }}>{h.note}</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function WeeklyReview({ goals, onClose }) {
  const [reflection, setReflection] = useState("");
  const completed = goals.filter(g => g.status === "Completed" && !g.archived);
  const highPending = goals.filter(g => g.status !== "Completed" && g.priority === "High" && !g.archived);
  const inProgress = goals.filter(g => g.status === "In Progress" && !g.archived);

  return (
    <div style={{ maxWidth: 560, margin: "0 auto", padding: "0 0 40px" }}>
      <div style={{ display: "flex", gap: 10, marginBottom: 28, alignItems: "center" }}>
        <button onClick={onClose} style={{ background: "rgba(255,255,255,0.08)", border: "1.5px solid rgba(255,255,255,0.12)", color: "#fff", borderRadius: 12, padding: "9px 18px", cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 700 }}>← Back</button>
        <h2 style={{ color: "#fff", fontFamily: "'Nunito', sans-serif", fontSize: 24, fontWeight: 900, margin: 0 }}>Weekly Review 📊</h2>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 28 }}>
        {[{ label: "Completed", value: completed.length, color: "#00e676", icon: "🏆" }, { label: "In Progress", value: inProgress.length, color: "#00d4ff", icon: "⚡" }, { label: "Critical", value: highPending.length, color: "#ff6b35", icon: "🔥" }].map(s => (
          <div key={s.label} style={{ background: "rgba(255,255,255,0.05)", border: `1.5px solid ${s.color}33`, borderRadius: 20, padding: "18px 12px", textAlign: "center" }}>
            <div style={{ fontSize: 26, marginBottom: 4 }}>{s.icon}</div>
            <div style={{ color: s.color, fontFamily: "'Nunito', sans-serif", fontSize: 32, fontWeight: 900, lineHeight: 1 }}>{s.value}</div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 700, marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {completed.length > 0 && (
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: "#00e676", fontFamily: "'Nunito', sans-serif", marginBottom: 12 }}>🏆 Completed This Week</div>
          {completed.map(g => (
            <div key={g.id} style={{ display: "flex", gap: 10, alignItems: "center", background: "rgba(0,230,118,0.07)", border: "1.5px solid rgba(0,230,118,0.2)", borderRadius: 14, padding: "13px 18px", marginBottom: 8 }}>
              <span style={{ color: "#00e676", fontSize: 20 }}>✓</span>
              <span style={{ color: "#e2e8f0", fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 700 }}>{g.title}</span>
            </div>
          ))}
        </div>
      )}

      {highPending.length > 0 && (
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: "#ff6b35", fontFamily: "'Nunito', sans-serif", marginBottom: 12 }}>🔥 High Priority — Still Pending</div>
          {highPending.map(g => (
            <div key={g.id} style={{ display: "flex", gap: 12, alignItems: "center", background: "rgba(255,107,53,0.07)", border: "1.5px solid rgba(255,107,53,0.2)", borderRadius: 14, padding: "13px 18px", marginBottom: 8 }}>
              <ProgressRing value={g.progress} size={34} stroke={3} color="#ff6b35" />
              <span style={{ color: "#e2e8f0", fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 700 }}>{g.title}</span>
              <span style={{ marginLeft: "auto", color: "#ff6b35", fontFamily: "'Nunito', sans-serif", fontSize: 14, fontWeight: 800 }}>{g.progress}%</span>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginBottom: 24 }}>
        <label style={{ ...labelBase, color: "#a78bfa" }}>💜 What worked well this week?</label>
        <textarea value={reflection} onChange={e => setReflection(e.target.value)} rows={4}
          placeholder="Reflect and celebrate your wins, big or small..." style={{ ...inputBase, resize: "none" }} />
      </div>

      <button onClick={onClose} style={{ width: "100%", padding: "17px", borderRadius: 18, background: "linear-gradient(135deg, #a78bfa, #6366f1)", border: "none", color: "#fff", fontFamily: "'Nunito', sans-serif", fontSize: 17, fontWeight: 900, cursor: "pointer", boxShadow: "0 10px 34px rgba(167,139,250,0.35)" }}>
        Plan Next Week →
      </button>
    </div>
  );
}

export default function GoalPlannerApp() {
  const [goals, setGoals] = useState([]);
  const [view, setView] = useState("dashboard");
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [celebration, setCelebration] = useState(false);
  const [loading, setLoading] = useState(true);
  const [filterPriority, setFilterPriority] = useState("All");
  const [sortBy, setSortBy] = useState("Priority");
  const [quoteIdx] = useState(Math.floor(Math.random() * QUOTES.length));
  const streak = 4;

  useEffect(() => {
    (async () => {
      try {
        const r = await window.storage.get("goals_v2");
        if (r) setGoals(JSON.parse(r.value));
      } catch {}
      setLoading(false);
    })();
  }, []);

  const saveGoals = async (g) => {
    setGoals(g);
    try { await window.storage.set("goals_v2", JSON.stringify(g)); } catch {}
  };

  const handleUpdateGoal = (updated) => {
    const prev = goals.find(g => g.id === updated.id);
    if (prev?.status !== "Completed" && updated.status === "Completed") setCelebration(true);
    saveGoals(goals.map(g => g.id === updated.id ? { ...updated, updatedAt: today() } : g));
    if (selectedGoal?.id === updated.id) setSelectedGoal(updated);
  };

  const sortedGoals = [...goals.filter(g => !g.archived)]
    .filter(g => filterPriority === "All" || g.priority === filterPriority)
    .sort((a, b) => {
      if (sortBy === "Priority") return PRIORITIES.indexOf(a.priority) - PRIORITIES.indexOf(b.priority);
      if (sortBy === "Due Date") return (a.dueDate || "z").localeCompare(b.dueDate || "z");
      return a.category.localeCompare(b.category);
    });

  const todayGoals = goals.filter(g => !g.archived && g.priority === "High" && g.status !== "Completed").slice(0, 3);
  const inProgress = goals.filter(g => g.status === "In Progress" && !g.archived).length;
  const completed = goals.filter(g => g.status === "Completed" && !g.archived).length;
  const catProgress = CATEGORIES.map(c => {
    const cg = goals.filter(g => g.category === c && !g.archived);
    return { cat: c, pct: cg.length ? Math.round(cg.reduce((a, g) => a + g.progress, 0) / cg.length) : 0, count: cg.length };
  }).filter(x => x.count > 0);

  if (loading) return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ color: "#00d4ff", fontFamily: "'Nunito', sans-serif", fontSize: 20, fontWeight: 800 }}>Loading your goals... ⚡</div>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", color: "#e2e8f0" }}>
      <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&display=swap" rel="stylesheet" />
      <style>{`
        @keyframes float1 { 0%,100%{transform:translate(-50%,-50%) translate(0,0)} 50%{transform:translate(-50%,-50%) translate(-20px,15px)} }
        @keyframes float2 { 0%,100%{transform:translate(-50%,-50%) translate(0,0)} 50%{transform:translate(-50%,-50%) translate(15px,-20px)} }
        @keyframes float3 { 0%,100%{transform:translate(-50%,-50%) translate(0,0)} 50%{transform:translate(-50%,-50%) translate(-10px,20px)} }
        @keyframes pulse  { 0%,100%{opacity:0.5; transform:translate(-50%,-50%) scale(1)} 50%{opacity:1; transform:translate(-50%,-50%) scale(1.6)} }
        @keyframes popIn  { 0%{transform:scale(0) rotate(-10deg)} 80%{transform:scale(1.15)} 100%{transform:scale(1)} }
        @keyframes fall   { 0%{transform:translateY(-20px) rotate(0);opacity:1} 100%{transform:translateY(110vh) rotate(720deg);opacity:0} }
        @keyframes slideUp      { from{transform:translateY(20px);opacity:0} to{transform:translateY(0);opacity:1} }
        @keyframes savePulse    { 0%{transform:scale(1)} 50%{transform:scale(1.05)} 100%{transform:scale(1.03)} }
        @keyframes checkPop     { 0%{transform:scale(0) rotate(-20deg)} 70%{transform:scale(1.3) rotate(5deg)} 100%{transform:scale(1) rotate(0)} }
        @keyframes particleBurst{ 0%{transform:translateY(0) scale(1);opacity:1} 100%{transform:translateY(-28px) scale(0);opacity:0} }
        * { box-sizing: border-box; }
        select option { background: #0a0a0f; }
        ::-webkit-scrollbar { width: 5px }
        ::-webkit-scrollbar-thumb { background: rgba(0,212,255,0.3); border-radius: 3px }
      `}</style>
      <Bokeh />
      {celebration && <Celebration onDone={() => setCelebration(false)} />}

      <div style={{ position: "relative", zIndex: 1, maxWidth: 620, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ padding: "28px 24px 0", display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: "#00d4ff", fontFamily: "'Nunito', sans-serif", letterSpacing: 0.5, marginBottom: 3 }}>GOAL PLANNER</div>
            <div style={{ fontSize: 30, fontWeight: 900, color: "#ffffff", fontFamily: "'Nunito', sans-serif", letterSpacing: -0.5 }}>My Goals 🎯</div>
          </div>
          <div style={{ background: "rgba(255,107,53,0.12)", border: "2px solid rgba(255,107,53,0.3)", borderRadius: 18, padding: "12px 18px", textAlign: "center" }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: "#ff6b35", fontFamily: "'Nunito', sans-serif", textTransform: "uppercase", marginBottom: 2 }}>Streak</div>
            <div style={{ fontSize: 24, fontWeight: 900, color: "#ff6b35", fontFamily: "'Nunito', sans-serif", lineHeight: 1 }}>🔥 {streak}</div>
          </div>
        </div>

        <div style={{ padding: "0 24px 120px" }}>
          {view === "dashboard" && (
            <div style={{ animation: "slideUp 0.35s cubic-bezier(.4,0,.2,1)" }}>
              {/* Quote */}
              <div style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(167,139,250,0.08))", border: "1.5px solid rgba(167,139,250,0.22)", borderRadius: 20, padding: "16px 20px", marginBottom: 28, display: "flex", gap: 12, alignItems: "center" }}>
                <span style={{ fontSize: 26 }}>💬</span>
                <p style={{ color: "#c4b5fd", fontFamily: "'Nunito', sans-serif", fontSize: 16, fontWeight: 700, margin: 0, lineHeight: 1.5 }}>{QUOTES[quoteIdx]}</p>
              </div>

              {/* Stats */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 30 }}>
                {[{ label: "Active", value: inProgress, color: "#00d4ff", icon: "⚡" }, { label: "Done", value: completed, color: "#00e676", icon: "✅" }, { label: "Total", value: goals.filter(g => !g.archived).length, color: "#a78bfa", icon: "🎯" }].map(s => (
                  <div key={s.label} style={{ background: "rgba(255,255,255,0.05)", border: `1.5px solid ${s.color}28`, borderRadius: 22, padding: "18px 12px", textAlign: "center", backdropFilter: "blur(20px)" }}>
                    <div style={{ fontSize: 24, marginBottom: 4 }}>{s.icon}</div>
                    <div style={{ color: s.color, fontFamily: "'Nunito', sans-serif", fontSize: 32, fontWeight: 900, lineHeight: 1 }}>{s.value}</div>
                    <div style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'Nunito', sans-serif", fontSize: 13, fontWeight: 700, marginTop: 4 }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Today's Focus */}
              <div style={{ marginBottom: 30 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                  <h3 style={{ color: "#fff", fontFamily: "'Nunito', sans-serif", fontSize: 20, fontWeight: 900, margin: 0 }}>🎯 Today's Focus</h3>
                  <span style={{ color: "rgba(255,255,255,0.3)", fontFamily: "'Nunito', sans-serif", fontSize: 13, fontWeight: 700 }}>Top 3 high priority</span>
                </div>
                {todayGoals.length === 0 ? (
                  <div style={{ background: "rgba(255,255,255,0.04)", border: "1.5px dashed rgba(255,255,255,0.1)", borderRadius: 22, padding: "32px 20px", textAlign: "center" }}>
                    <div style={{ fontSize: 42, marginBottom: 10 }}>🌟</div>
                    <div style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'Nunito', sans-serif", fontSize: 16, fontWeight: 700 }}>No high priority goals yet!</div>
                    <div style={{ color: "rgba(255,255,255,0.25)", fontFamily: "'Nunito', sans-serif", fontSize: 14, fontWeight: 600, marginTop: 4 }}>Add a goal below to get started.</div>
                  </div>
                ) : todayGoals.map(g => <div key={g.id} style={{ marginBottom: 12 }}><GoalCard goal={g} onOpen={() => { setSelectedGoal(g); setView("detail"); }} /></div>)}
              </div>

              {/* Category Progress */}
              {catProgress.length > 0 && (
                <div style={{ marginBottom: 30 }}>
                  <h3 style={{ color: "#fff", fontFamily: "'Nunito', sans-serif", fontSize: 20, fontWeight: 900, margin: "0 0 16px" }}>📊 By Category</h3>
                  <div style={{ background: "rgba(255,255,255,0.05)", border: "1.5px solid rgba(255,255,255,0.08)", borderRadius: 22, padding: "20px 22px", backdropFilter: "blur(20px)" }}>
                    {catProgress.map((c, i) => {
                      const cc = CAT_CONFIG[c.cat];
                      return (
                        <div key={c.cat} style={{ marginBottom: i < catProgress.length - 1 ? 18 : 0 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                            <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 800, color: "#e2e8f0" }}>{cc.icon} {c.cat} <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 13, fontWeight: 600 }}>({c.count})</span></span>
                            <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 900, color: cc.color }}>{c.pct}%</span>
                          </div>
                          <div style={{ height: 9, background: "rgba(255,255,255,0.07)", borderRadius: 9 }}>
                            <div style={{ height: "100%", width: `${c.pct}%`, background: `linear-gradient(90deg, ${cc.color}, ${cc.color}bb)`, borderRadius: 9, transition: "width 0.6s ease", boxShadow: `0 0 12px ${cc.color}55` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* All Goals */}
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
                  <h3 style={{ color: "#fff", fontFamily: "'Nunito', sans-serif", fontSize: 20, fontWeight: 900, margin: 0 }}>All Goals</h3>
                  <div style={{ display: "flex", gap: 8 }}>
                    <select value={filterPriority} onChange={e => setFilterPriority(e.target.value)} style={{ ...inputBase, padding: "8px 12px", fontSize: 13, width: "auto" }}>
                      <option>All</option>
                      {PRIORITIES.map(p => <option key={p}>{p}</option>)}
                    </select>
                    <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ ...inputBase, padding: "8px 12px", fontSize: 13, width: "auto" }}>
                      {["Priority", "Due Date", "Category"].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                {sortedGoals.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "44px 20px" }}>
                    <div style={{ fontSize: 52, marginBottom: 14 }}>🚀</div>
                    <div style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'Nunito', sans-serif", fontSize: 17, fontWeight: 800, marginBottom: 6 }}>No goals yet!</div>
                    <div style={{ color: "rgba(255,255,255,0.25)", fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 600 }}>Tap the + button to add your first goal.</div>
                  </div>
                ) : sortedGoals.map(g => <div key={g.id} style={{ marginBottom: 12 }}><GoalCard goal={g} onOpen={() => { setSelectedGoal(g); setView("detail"); }} /></div>)}
              </div>
            </div>
          )}

          {view === "create" && (
            <div style={{ animation: "slideUp 0.35s cubic-bezier(.4,0,.2,1)" }}>
              <CreateGoal onSave={(form) => { saveGoals([...goals, { ...form, id: generateId(), createdAt: today(), history: [] }]); setView("dashboard"); }} onCancel={() => setView("dashboard")} />
            </div>
          )}

          {view === "detail" && selectedGoal && (
            <div style={{ animation: "slideUp 0.35s cubic-bezier(.4,0,.2,1)" }}>
              <GoalDetail goal={goals.find(g => g.id === selectedGoal.id) || selectedGoal} onUpdate={handleUpdateGoal} onBack={() => setView("dashboard")} onDelete={() => { saveGoals(goals.filter(g => g.id !== selectedGoal.id)); setView("dashboard"); setSelectedGoal(null); }} />
            </div>
          )}

          {view === "review" && (
            <div style={{ animation: "slideUp 0.35s cubic-bezier(.4,0,.2,1)" }}>
              <WeeklyReview goals={goals} onClose={() => setView("dashboard")} />
            </div>
          )}
        </div>
      </div>

      {/* Bottom Nav */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 10, background: "rgba(10,10,15,0.94)", borderTop: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(28px)", paddingBottom: 18 }}>
        <div style={{ maxWidth: 620, margin: "0 auto", display: "flex", justifyContent: "space-around", alignItems: "center", padding: "12px 24px 0" }}>
          {[
            { id: "dashboard", icon: "🏠", label: "Home" },
            { id: "create",    icon: "+",   label: "New Goal", accent: true },
            { id: "review",    icon: "📋",  label: "Review" },
          ].map(tab => (
            <button key={tab.id} onClick={() => setView(tab.id)} style={{
              display: "flex", flexDirection: "column", alignItems: "center", gap: 5,
              background: tab.accent ? "linear-gradient(135deg, #ff6b35, #ff3d71)" : "transparent",
              border: "none", borderRadius: tab.accent ? 22 : 0,
              padding: tab.accent ? "14px 34px" : "6px 20px",
              cursor: "pointer",
              boxShadow: tab.accent ? "0 8px 32px rgba(255,107,53,0.45)" : "none",
              transform: tab.accent ? "translateY(-10px)" : "none",
              transition: "all 0.2s",
            }}>
              <span style={{ fontSize: tab.accent ? 24 : 22, lineHeight: 1 }}>{tab.icon}</span>
              <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 11, fontWeight: 800, color: view === tab.id && !tab.accent ? "#00d4ff" : tab.accent ? "#fff" : "rgba(255,255,255,0.38)", letterSpacing: 0.3 }}>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
