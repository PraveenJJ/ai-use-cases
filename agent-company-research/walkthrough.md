# Company Research App — Walkthrough

## What Was Built

An AI-powered company research web app that takes a company name, uses Google Gemini with Google Search grounding to research it, and displays structured results in a side pane. Results are also exported as markdown files.

## Architecture

```mermaid
graph LR
  A[Browser - Vite] -->|/api/research| B[Express Server :3001]
  B -->|Gemini + Google Search| C[Google Gemini API]
  C -->|Structured JSON| B
  B -->|Response + .md file| A
```

## Files Created

| File | Purpose |
|------|---------|
| [package.json](file:///c:/Users/Pc/MyFiles/Coding/Ai-Agents/agent-company-research/package.json) | Dependencies & scripts |
| [server/index.js](file:///c:/Users/Pc/MyFiles/Coding/Ai-Agents/agent-company-research/server/index.js) | Express API server |
| [server/agent.js](file:///c:/Users/Pc/MyFiles/Coding/Ai-Agents/agent-company-research/server/agent.js) | Gemini AI agent with Google Search grounding |
| [server/exporter.js](file:///c:/Users/Pc/MyFiles/Coding/Ai-Agents/agent-company-research/server/exporter.js) | Markdown report generator |
| [index.html](file:///c:/Users/Pc/MyFiles/Coding/Ai-Agents/agent-company-research/index.html) | Split-pane layout |
| [src/main.js](file:///c:/Users/Pc/MyFiles/Coding/Ai-Agents/agent-company-research/src/main.js) | Frontend logic & rendering |
| [src/style.css](file:///c:/Users/Pc/MyFiles/Coding/Ai-Agents/agent-company-research/src/style.css) | Dark theme with glassmorphism |
| [vite.config.js](file:///c:/Users/Pc/MyFiles/Coding/Ai-Agents/agent-company-research/vite.config.js) | Vite dev server + API proxy |

## How to Run

1. **Add your API key**: Copy [.env.example](file:///c:/Users/Pc/MyFiles/Coding/Ai-Agents/agent-company-research/.env.example) to `.env` and set `GEMINI_API_KEY`
2. **Start both servers**: `npm run dev:all`
3. **Open**: http://localhost:5173

## Verification

- ✅ Express server starts on port 3001
- ✅ Vite dev server starts on port 5173
- ✅ UI renders with split-pane layout, dark theme, all components
- ✅ No console errors

![App UI](C:/Users/Pc/.gemini/antigravity/brain/afb5652b-b134-4cea-bfb8-34f8d97576eb/ui_verification_1774199489299.webp)
