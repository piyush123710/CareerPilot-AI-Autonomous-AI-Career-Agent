# CareerPilot AI — Autonomous AI Career Agent

CareerPilot AI is an advanced autonomous career agent and job search orchestration platform designed to assist job seekers with personalized job matching, resume optimization, mock interview coaching, application tracking, and salary negotiation.

## 🚀 Key Features

1. **Multi-Agent War Room (LangGraph Simulation)**
   - Visualizes real-time collaboration between specialized AI agents: *Researcher Agent*, *Matchmaker Agent*, *ATS Optimizer*, and *Interview Strategist*.
   - Executes deep RAG pipelines across resumes and job descriptions.

2. **AI Job Matcher & 1-Click Tailor**
   - Curates high-alignment job opportunities with 0–100% match score breakdowns.
   - Instantly generates tailored cover letters optimized for each role.

3. **Resume & ATS Architect**
   - Deep ATS keyword scanner identifying missing high-value tech terms.
   - Automatically rewrites experience bullet points using the STAR method (Situation, Task, Action, Result).

4. **Live AI Mock Interviewer**
   - Interactive roleplay interview sessions tailored to specific engineering & technical roles.
   - Provides real-time scoring on clarity, professional confidence, and STAR structure adherence.

5. **Application Kanban Tracker**
   - Streamlined pipeline tracking across Wishlist, Applied, Interviewing, and Offers.
   - Automated AI follow-up email generator.

6. **Salary & Compensation Negotiator**
   - Market compensation analysis and benchmark estimates.
   - Generates persuasive counter-offer negotiation scripts.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, Lucide Icons, Motion.
- **Backend**: Node.js, Express, TypeScript, Vite Dev Middleware.
- **AI Engine**: `@google/genai` SDK (`gemini-4-hydrogen`) with structured JSON outputs and streaming reasoning.

---

## 🏃 Getting Started

1. Ensure your Gemini API key is configured in the AI Studio **Secrets** panel (`GEMINI_API_KEY`).
2. Run development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000` to access CareerPilot AI.
