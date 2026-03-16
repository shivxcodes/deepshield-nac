// ─── STUDENTS ───────────────────────────────────────────────────────────────
export const STUDENTS = [
  { id: "S01", name: "Aarav Mehta",     dept: "CSE", year: "3rd", av: "AM" },
  { id: "S02", name: "Priya Sharma",    dept: "IT",  year: "2nd", av: "PS" },
  { id: "S03", name: "Rohan Gupta",     dept: "ECE", year: "4th", av: "RG" },
  { id: "S04", name: "Kavya Nair",      dept: "CSE", year: "1st", av: "KN" },
  { id: "S05", name: "Arjun Verma",     dept: "ME",  year: "3rd", av: "AV" },
  { id: "S06", name: "Sneha Pillai",    dept: "IT",  year: "4th", av: "SP" },
  { id: "S07", name: "Dev Joshi",       dept: "CSE", year: "2nd", av: "DJ" },
  { id: "S08", name: "Riya Singh",      dept: "EEE", year: "1st", av: "RS" },
  { id: "S09", name: "Kiran Reddy",     dept: "CSE", year: "3rd", av: "KR" },
  { id: "S10", name: "Ananya Das",      dept: "IT",  year: "2nd", av: "AD" },
  { id: "S11", name: "Vikram Rao",      dept: "ECE", year: "4th", av: "VR" },
  { id: "S12", name: "Pooja Iyer",      dept: "CSE", year: "3rd", av: "PI" },
  { id: "S13", name: "Harsh Patel",     dept: "ME",  year: "2nd", av: "HP" },
  { id: "S14", name: "Nisha Tiwari",    dept: "IT",  year: "1st", av: "NT" },
  { id: "S15", name: "Aditya Kumar",    dept: "CSE", year: "4th", av: "AK" },
  { id: "S16", name: "Meera Krishnan",  dept: "EEE", year: "2nd", av: "MK" },
  { id: "S17", name: "Siddharth Bose",  dept: "IT",  year: "3rd", av: "SB" },
  { id: "S18", name: "Tanvi Shah",      dept: "CSE", year: "1st", av: "TS" },
  { id: "S19", name: "Nikhil Pandey",   dept: "ECE", year: "4th", av: "NP" },
  { id: "S20", name: "Divya Menon",     dept: "IT",  year: "2nd", av: "DM" },
  { id: "S21", name: "Rahul Saxena",    dept: "CSE", year: "3rd", av: "RA" },
  { id: "S22", name: "Ishita Ghosh",    dept: "ME",  year: "1st", av: "IG" },
];

// ─── RESOURCES ───────────────────────────────────────────────────────────────
export const RESOURCES = [
  "University LMS", "Lab Servers", "Research DB", "Exam Portal",
  "Campus WiFi", "Admin Panel", "Cloud IDE", "Library Portal",
  "Git Repos", "VPN Gateway",
];

// ─── ACTIONS  [name, riskDelta, probability] ──────────────────────────────────
export const ACTS = [
  ["Login",          -2,  0.22],
  ["File Download",   1,  0.16],
  ["Lab Access",      0,  0.13],
  ["Portal Browse",  -1,  0.12],
  ["API Call",        2,  0.10],
  ["Config Change",   7,  0.08],
  ["Data Export",    10,  0.07],
  ["Off-hours Login",13,  0.05],
  ["Bulk Download",  15,  0.04],
  ["Failed Auth",    19,  0.02],
];

// Weighted random action picker
export function pickAct() {
  let r = Math.random(), c = 0;
  for (let i = 0; i < ACTS.length; i++) {
    c += ACTS[i][2];
    if (r < c) return ACTS[i];
  }
  return ACTS[0];
}

// ─── RISK HELPERS ─────────────────────────────────────────────────────────────
export const riskColor = (s) =>
  s < 28 ? "#0369a1" : s < 60 ? "#b45309" : s < 82 ? "#c2410c" : "#b91c1c";

export const riskLabel = (s) =>
  s < 28 ? "SAFE" : s < 60 ? "WATCH" : s < 82 ? "ALERT" : "BLOCKED";

export const accessLabel = (s) =>
  s < 28 ? "Full Access" : s < 60 ? "Limited" : s < 82 ? "Restricted" : "Blocked";

export const riskBg = (s) =>
  s < 28 ? "#e0f2fe" : s < 60 ? "#fef3c7" : s < 82 ? "#ffedd5" : "#fee2e2";

// ─── FONTS ────────────────────────────────────────────────────────────────────
export const F  = "'Times New Roman', Times, Georgia, serif";
export const FM = "Georgia, 'Times New Roman', serif";

// ─── THEME COLORS ─────────────────────────────────────────────────────────────
export const C = {
  page:    "#f8f7f4",
  surface: "#ffffff",
  surface2:"#faf9f7",
  surface3:"#f0eeeb",
  border:  "#ddd9d3",
  border2: "#c8c3bb",
  primary: "#1a4a8a",
  cyan:    "#0369a1",
  amber:   "#92400e",
  orange:  "#9a3412",
  red:     "#991b1b",
  green:   "#166534",
  text:    "#1a1714",
  text2:   "#2d2926",
  muted:   "#6b6460",
  faint:   "#9c9490",
  shadow:  "0 1px 4px rgba(0,0,0,.07),0 1px 2px rgba(0,0,0,.04)",
};

// ─── SHARED STYLE OBJECTS ─────────────────────────────────────────────────────
export const cardStyle = {
  background: C.surface,
  border: `1px solid ${C.border}`,
  borderRadius: 8,
  padding: 16,
  boxShadow: C.shadow,
};

export const captionStyle = {
  fontSize: 11,
  letterSpacing: 1,
  color: C.faint,
  marginBottom: 10,
  fontFamily: F,
  textTransform: "uppercase",
  display: "block",
  fontWeight: "bold",
  fontStyle: "italic",
};
