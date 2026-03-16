# DeepShield NAC — Setup Guide for VS Code & Localhost

## Project Folder Structure

```
deepshield-nac/
├── package.json
├── public/
│   └── index.html
└── src/
    ├── index.js          ← Entry point
    ├── App.js            ← Main app (tabs, topbar, layout)
    ├── data.js           ← All data, constants, helpers
    ├── components/
    │   ├── Gauge.js      ← Risk gauge circle
    │   ├── Radar.js      ← Behavioural radar chart
    │   ├── Spark.js      ← Sparkline mini chart
    │   └── Sidebar.js    ← Left student list panel
    └── tabs/
        ├── Dashboard.js  ← Dashboard tab
        ├── Students.js   ← Students grid tab
        ├── Alerts.js     ← Alerts tab
        ├── AIModel.js    ← AI Model info tab
        ├── Policies.js   ← Policy toggles tab
        └── About.js      ← About project tab
```

---

## STEP 1 — Install Node.js (one-time only)

1. Go to: https://nodejs.org
2. Download the **LTS version** (e.g. 20.x)
3. Install it — keep all default options
4. After install, open **Command Prompt** and check:
   ```
   node -v
   npm -v
   ```
   Both should show version numbers. ✅

---

## STEP 2 — Open Project in VS Code

1. Open **VS Code**
2. Go to **File → Open Folder**
3. Select the `deepshield-nac` folder
4. You'll see all files in the left panel (Explorer)

**Recommended VS Code Extensions to install:**
- `ES7+ React/Redux/React-Native snippets`
- `Prettier - Code formatter`
- `Auto Rename Tag`

---

## STEP 3 — Install Dependencies

1. In VS Code, open the **Terminal**:
   - Menu → **Terminal → New Terminal**  
   - Or press `` Ctrl + ` `` (backtick)

2. You'll see a terminal at the bottom. Type:
   ```bash
   npm install
   ```
3. Wait ~1-2 minutes. It downloads React and all dependencies into `node_modules/`.

---

## STEP 4 — Run on Localhost

In the same terminal, type:
```bash
npm start
```

✅ This will:
- Start a local development server
- **Automatically open your browser** at `http://localhost:3000`
- The app runs live — any code change auto-refreshes!

---

## STEP 5 — Show to Your Mentor

### Option A — Show Live on Localhost (Best for demo)
- Run `npm start` before the meeting
- Open browser at `http://localhost:3000`
- Walk through all 6 tabs: Dashboard, Students, Alerts, AI Model, Policies, About

### Option B — Show Code Structure in VS Code
- Open VS Code Explorer (left panel) to show the organized file structure
- Open `App.js` → show the main layout logic
- Open `data.js` → explain the LSTM simulation and risk scoring
- Open any tab file (e.g. `Dashboard.js`) → show clean component code

### Option C — Use the Standalone HTML File
- The `DeepShield_NAC.html` file also works — just double-click it in any browser
- No installation needed — good as a backup

---

## Troubleshooting

| Problem | Solution |
|---|---|
| `npm: command not found` | Re-install Node.js from nodejs.org |
| Port 3000 already in use | Type `npm start` — it'll ask to use port 3001, press Y |
| White screen in browser | Open browser console (F12), check for errors |
| Module not found error | Run `npm install` again |

---

## Quick Commands Reference

```bash
npm install    # Install all packages (run once)
npm start      # Start localhost server (http://localhost:3000)
npm run build  # Build production version (for deployment)
```

---

*DeepShield NAC — Adaptive Network Access Control using Deep Learning & Cloud*
