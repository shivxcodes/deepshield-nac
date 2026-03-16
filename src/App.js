import { useState, useEffect, useRef, useCallback } from "react";
import { STUDENTS, RESOURCES, pickAct, riskColor, riskLabel, riskBg, F, C, cardStyle } from "./data";
import Sidebar    from "./components/Sidebar";
import Dashboard  from "./tabs/Dashboard";
import Students   from "./tabs/Students";
import Alerts     from "./tabs/Alerts";
import AIModel    from "./tabs/AIModel";
import Policies   from "./tabs/Policies";
import About      from "./tabs/About";

// ── Helper: build initial state for all students ──────────────────────────────
function initStates() {
  return Object.fromEntries(
    STUDENTS.map((s) => [
      s.id,
      {
        risk:    Math.floor(Math.random() * 35 + 5),
        radar:   Array.from({ length: 6 }, () => Math.floor(Math.random() * 50 + 15)),
        history: Array.from({ length: 15 }, () => Math.floor(Math.random() * 35 + 5)),
        blocked: false,
        cnt:     0,
        last:    "Login",
      },
    ])
  );
}

export default function App() {
  const [states,    setStates]    = useState(initStates);
  const [sel,       setSel]       = useState("S01");
  const [feed,      setFeed]      = useState([]);
  const [alerts,    setAlerts]    = useState([]);
  const [tab,       setTab]       = useState("dashboard");
  const [running,   setRunning]   = useState(true);
  const [processed, setProcessed] = useState(0);
  const [search,    setSearch]    = useState("");
  const [policies,  setPolicies]  = useState({
    mfa: true, geo: true, time: false, device: true, autoBlock: true, adaptive: false,
  });
  const iRef = useRef(null);

  // ── Simulation tick ──────────────────────────────────────────────────────────
  const tick = useCallback(() => {
    setProcessed((p) => p + Math.floor(Math.random() * 4 + 1));

    const st     = STUDENTS[Math.floor(Math.random() * STUDENTS.length)];
    const [action, delta] = pickAct();
    const res    = RESOURCES[Math.floor(Math.random() * RESOURCES.length)];

    setStates((prev) => {
      const s  = { ...prev[st.id] };
      const nr = Math.max(0, Math.min(100, Math.round(s.risk + delta + (Math.random() - 0.52) * 4)));
      const wasBlocked = s.blocked;
      const isBlocked  = nr >= 82;

      const ev = {
        id:     Date.now() + Math.random(),
        sid:    st.id,
        name:   st.name,
        dept:   st.dept,
        action, res, risk: nr, delta,
        ts:     new Date().toLocaleTimeString(),
        label:  riskLabel(nr),
      };

      setFeed((f) => [ev, ...f.slice(0, 99)]);

      if (!wasBlocked && isBlocked)
        setAlerts((a) => [{ id: ev.id, name: st.name, dept: st.dept, action, score: nr, ts: ev.ts, level: "CRITICAL" }, ...a.slice(0, 29)]);
      else if (nr >= 60 && nr < 82 && Math.random() < 0.07)
        setAlerts((a) => [{ id: ev.id + 1, name: st.name, dept: st.dept, action, score: nr, ts: ev.ts, level: "HIGH" }, ...a.slice(0, 29)]);

      return {
        ...prev,
        [st.id]: {
          risk:    nr,
          radar:   s.radar.map((v) => Math.max(5, Math.min(100, Math.round(v + (Math.random() - 0.5) * 6)))),
          history: [...s.history.slice(-19), nr],
          blocked: isBlocked,
          cnt:     s.cnt + 1,
          last:    action,
        },
      };
    });
  }, []);

  useEffect(() => {
    if (running) { iRef.current = setInterval(tick, 1100); }
    else clearInterval(iRef.current);
    return () => clearInterval(iRef.current);
  }, [running, tick]);

  // ── Derived data ─────────────────────────────────────────────────────────────
  const allData    = STUDENTS.map((s) => ({ ...s, ...states[s.id] }));
  const filtered   = allData.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.dept.toLowerCase().includes(search.toLowerCase())
  );
  const selS       = allData.find((s) => s.id === sel) || allData[0];
  const avgRisk    = Math.round(allData.reduce((a, s) => a + s.risk, 0) / allData.length);
  const blockedCnt = allData.filter((s) => s.blocked).length;
  const safeCnt    = allData.filter((s) => s.risk < 28).length;

  // ── Tabs config ───────────────────────────────────────────────────────────────
  const TABS = [
    ["dashboard", "Dashboard"],
    ["students",  "Students (22)"],
    ["alerts",    `Alerts${alerts.length > 0 ? ` (${alerts.length})` : ""}`],
    ["model",     "AI Model"],
    ["policy",    "Policies"],
    ["about",     "About Project"],
  ];

  return (
    <div style={{ minHeight: "100vh", background: C.page, color: C.text, fontFamily: F, display: "flex", flexDirection: "column" }}>
      <style>{`
        @keyframes pulseG { 0%,100%{box-shadow:0 0 0 0 #16a34a40} 50%{box-shadow:0 0 0 5px transparent} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(4px)} to{opacity:1;transform:none} }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 5px; height: 5px }
        ::-webkit-scrollbar-track { background: #f0eeeb }
        ::-webkit-scrollbar-thumb { background: #c8c3bb; border-radius: 99px }
        .ucard:hover  { background: #f0eeeb !important; border-color: #1a4a8a !important; }
        .scard        { transition: all .2s; }
        .scard:hover  { border-color: #1a4a8a !important; transform: translateY(-2px); box-shadow: 0 6px 20px rgba(26,74,138,.12) !important; }
        .tabbt:hover:not(.atab) { color: #2d2926 !important; }
        .tog { cursor: pointer; transition: all .25s; }
        input::placeholder { color: #c8c3bb; }
        input:focus { outline: none; border-color: #1a4a8a !important; box-shadow: 0 0 0 3px rgba(26,74,138,.1) !important; }
      `}</style>

      {/* ── TOP BAR ─────────────────────────────────────────────────────────── */}
      <div style={{
        background: C.surface, borderBottom: `2px solid ${C.border}`,
        padding: "10px 22px", display: "flex", alignItems: "center",
        justifyContent: "space-between", boxShadow: "0 2px 6px rgba(0,0,0,.06)", flexShrink: 0,
      }}>
        {/* Logo + title */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <svg width={36} height={36} viewBox="0 0 36 36">
            <polygon points="18,2 33,10 33,26 18,34 3,26 3,10" fill="#eff6ff" stroke="#1a4a8a" strokeWidth={1.5} />
            <polygon points="18,7 28,13 28,23 18,29 8,23 8,13" fill="#dbeafe" stroke="#2563eb" strokeWidth={1} />
            <circle cx={18} cy={18} r={5} fill="#1a4a8a" />
            <circle cx={18} cy={18} r={8} fill="none" stroke="#93c5fd" strokeWidth={1} strokeDasharray="3,3">
              <animateTransform attributeName="transform" type="rotate" from="0 18 18" to="360 18 18" dur="8s" repeatCount="indefinite" />
            </circle>
          </svg>
          <div>
            <div style={{ fontFamily: F, fontSize: 18, fontWeight: "bold", color: C.primary, letterSpacing: 2, fontStyle: "italic" }}>
              DeepShield NAC
            </div>
            <div style={{ fontFamily: F, fontSize: 10, color: C.faint, letterSpacing: 1, marginTop: 1, fontStyle: "italic" }}>
              Adaptive Network Access Control · Deep Learning · Cloud
            </div>
          </div>
        </div>

        {/* Status badges + pause button */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7, background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 4, padding: "4px 10px" }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#16a34a", animation: "pulseG 2s infinite" }} />
            <span style={{ fontFamily: F, fontSize: 10, color: "#15803d", fontWeight: "bold" }}>AI Engine Live</span>
          </div>
          {[
            ["22 Students",                  "#eff6ff", "#1a4a8a", "#bfdbfe"],
            [processed.toLocaleString() + " Events", "#f8f7f4", "#475569", "#ddd9d3"],
            ["Accuracy 97.4%",               "#f0fdf4", "#166534", "#bbf7d0"],
          ].map(([t, bg, color, border]) => (
            <span key={t} style={{ fontFamily: F, fontSize: 10, padding: "4px 10px", borderRadius: 4, background: bg, border: `1px solid ${border}`, color, fontWeight: "bold", fontStyle: "italic" }}>
              {t}
            </span>
          ))}
          <button
            onClick={() => setRunning((r) => !r)}
            style={{
              fontFamily: F, fontSize: 10, padding: "5px 14px", borderRadius: 4, cursor: "pointer",
              border: `1.5px solid ${running ? "#fca5a5" : "#6ee7b7"}`,
              background: running ? "#fef2f2" : "#f0fdf4",
              color: running ? "#dc2626" : "#16a34a",
              fontWeight: "bold", fontStyle: "italic", transition: "all .2s",
            }}
          >
            {running ? "⏸ Pause" : "▶ Resume"}
          </button>
        </div>
      </div>

      {/* ── TABS ─────────────────────────────────────────────────────────────── */}
      <div style={{
        background: C.surface, borderBottom: `1px solid ${C.border}`,
        display: "flex", flexShrink: 0, padding: "0 22px",
        boxShadow: "0 1px 2px rgba(0,0,0,.03)",
      }}>
        {TABS.map(([k, label]) => (
          <button
            key={k}
            className={`tabbt ${tab === k ? "atab" : ""}`}
            onClick={() => setTab(k)}
            style={{
              fontFamily: F, fontSize: 11, fontStyle: "italic",
              fontWeight: tab === k ? "bold" : "normal",
              padding: "10px 16px", border: "none",
              background: tab === k ? "#eff6ff" : "transparent",
              color: tab === k ? C.primary : C.faint,
              borderBottom: tab === k ? `2.5px solid ${C.primary}` : "2.5px solid transparent",
              cursor: "pointer", transition: "all .2s",
              borderRadius: tab === k ? "6px 6px 0 0" : 0,
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ── MAIN LAYOUT ──────────────────────────────────────────────────────── */}
      <div style={{ display: "grid", gridTemplateColumns: "230px 1fr", flex: 1, minHeight: 0, overflow: "hidden" }}>

        <Sidebar
          filtered={filtered}
          sel={sel}
          setSel={setSel}
          search={search}
          setSearch={setSearch}
        />

        <div style={{ padding: 16, overflowY: "auto", display: "flex", flexDirection: "column", gap: 14, background: C.page }}>
          {tab === "dashboard" && (
            <Dashboard
              allData={allData} sel={sel} setSel={setSel} selS={selS}
              feed={feed} avgRisk={avgRisk} blockedCnt={blockedCnt}
              safeCnt={safeCnt} processed={processed}
            />
          )}
          {tab === "students" && <Students allData={allData} setSel={setSel} setTab={setTab} />}
          {tab === "alerts"   && <Alerts   alerts={alerts} />}
          {tab === "model"    && <AIModel  />}
          {tab === "policy"   && <Policies policies={policies} setPolicies={setPolicies} />}
          {tab === "about"    && <About    />}
        </div>
      </div>
    </div>
  );
}
