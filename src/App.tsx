/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Bot, 
  Briefcase, 
  FileText, 
  Mic, 
  Kanban, 
  TrendingUp, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  Send, 
  RefreshCw, 
  Upload, 
  DollarSign, 
  ShieldCheck, 
  Award, 
  ChevronRight,
  Layers,
  Search,
  Plus,
  Trash2,
  ExternalLink,
  MessageSquare,
  HelpCircle
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'warroom' | 'jobs' | 'resume' | 'interview' | 'tracker' | 'salary'>('warroom');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-indigo-500 selection:text-white">
      {/* Background ambient glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl"></div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 bg-indigo-600 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center space-x-3 border border-indigo-400/30 animate-bounce">
          <Sparkles className="w-5 h-5 text-indigo-200" />
          <span className="font-medium">{toast}</span>
        </div>
      )}

      {/* Header */}
      <header className="relative z-10 border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-xl sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-pink-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-bold bg-gradient-to-r from-white via-indigo-200 to-violet-400 bg-clip-text text-transparent">
                  CareerPilot AI
                </h1>
                <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-500/30 font-semibold tracking-wider uppercase">
                  LangGraph Agent v3.2
                </span>
              </div>
              <p className="text-xs text-slate-400">Autonomous Multi-Agent Career & Job Search Orchestration</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-3 bg-slate-800/50 px-3.5 py-1.5 rounded-full border border-slate-700/60 text-xs text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>15+ Tools Active</span>
              <span className="text-slate-600">|</span>
              <span>RAG Pipeline (200+ docs)</span>
            </div>
            <div className="flex items-center space-x-2 bg-slate-800/80 p-1 rounded-xl border border-slate-700">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-sm">
                PN
              </div>
              <span className="text-xs font-medium text-slate-300 pr-2 hidden sm:inline">Piyush Nagbansi</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Navigation Tabs */}
      <div className="relative z-10 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex space-x-1 overflow-x-auto no-scrollbar">
          {[
            { id: 'warroom', label: 'Agent War Room', icon: Bot },
            { id: 'jobs', label: 'AI Job Matcher', icon: Briefcase },
            { id: 'resume', label: 'Resume & ATS', icon: FileText },
            { id: 'interview', label: 'Mock Interviewer', icon: Mic },
            { id: 'tracker', label: 'Application Kanban', icon: Kanban },
            { id: 'salary', label: 'Salary Negotiator', icon: DollarSign },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-5 py-3.5 text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
                  isActive
                    ? 'border-indigo-500 text-indigo-400 bg-indigo-500/5'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content Body */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'warroom' && <AgentWarRoom showToast={showToast} />}
        {activeTab === 'jobs' && <JobMatcher showToast={showToast} />}
        {activeTab === 'resume' && <ResumeArchitect showToast={showToast} />}
        {activeTab === 'interview' && <MockInterviewer showToast={showToast} />}
        {activeTab === 'tracker' && <ApplicationTracker showToast={showToast} />}
        {activeTab === 'salary' && <SalaryNegotiator showToast={showToast} />}
      </main>
    </div>
  );
}

/* ==========================================================
   1. AGENT WAR ROOM (LangGraph Visualizer & Orchestrator)
   ========================================================== */
function AgentWarRoom({ showToast }: { showToast: (msg: string) => void }) {
  const [query, setQuery] = useState('Find remote Senior AI Full-Stack Engineer roles paying $180k+ with React & Python');
  const [taskType, setTaskType] = useState('full_search');
  const [running, setRunning] = useState(false);
  const [resultData, setResultData] = useState<any>(null);

  const runAgent = async () => {
    setRunning(true);
    try {
      const res = await fetch('/api/agent/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taskType, query })
      });
      const data = await res.json();
      setResultData(data);
      showToast('Multi-agent pipeline successfully executed!');
    } catch (err) {
      showToast('Error executing agent pipeline');
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-indigo-900/40 via-violet-900/30 to-slate-900/60 p-8 rounded-3xl border border-indigo-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-4 border border-indigo-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Autonomous LangGraph Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-3">
            Multi-Agent Career War Room
          </h2>
          <p className="text-slate-300 text-base leading-relaxed mb-6">
            Watch CareerPilot's specialized autonomous agents collaborate in real-time. 
            From market research and resume RAG retrieval to automated ATS optimization and interview strategy.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter your career goal or search prompt..."
              className="flex-1 bg-slate-900/80 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 shadow-inner"
            />
            <button
              onClick={runAgent}
              disabled={running}
              className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
            >
              {running ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Agents Running...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Deploy Agents</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Agent Graph Visualizer Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { name: 'Researcher Agent', role: 'Scans 500+ job boards & market data', icon: Search, color: 'border-cyan-500/30 bg-cyan-500/5 text-cyan-400' },
          { name: 'Matchmaker Agent', role: 'RAG retrieval across 200+ resumes', icon: Briefcase, color: 'border-indigo-500/30 bg-indigo-500/5 text-indigo-400' },
          { name: 'ATS Optimizer', role: 'Keyword density & STAR bullet rewrite', icon: FileText, color: 'border-violet-500/30 bg-violet-500/5 text-violet-400' },
          { name: 'Interview Coach', role: 'Generates behavioral questions & tactics', icon: Mic, color: 'border-pink-500/30 bg-pink-500/5 text-pink-400' },
        ].map((agent, i) => {
          const Icon = agent.icon;
          return (
            <div key={i} className={`p-6 rounded-2xl border ${agent.color} backdrop-blur shadow-xl flex flex-col justify-between`}>
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-slate-900/80 border border-slate-700`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="flex items-center space-x-1.5 text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>Ready</span>
                  </span>
                </div>
                <h3 className="font-bold text-white text-base mb-1">{agent.name}</h3>
                <p className="text-xs text-slate-400 mb-4">{agent.role}</p>
              </div>
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
                <span>Tools: 4 Active</span>
                <span className="text-indigo-400 font-mono">v3.2</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Execution Results / Agent Logs */}
      {(resultData || running) && (
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-2xl backdrop-blur">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
            <div className="flex items-center space-x-3">
              <Bot className="w-6 h-6 text-indigo-400" />
              <h3 className="text-lg font-bold text-white">Agent Execution Stream & RAG Output</h3>
            </div>
            {running && <span className="text-xs text-indigo-400 animate-pulse">Processing vector embeddings & LLM reasoning...</span>}
          </div>

          {resultData?.agentLogs && (
            <div className="space-y-3 mb-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Step-by-Step Agent Reasoning</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {resultData.agentLogs.map((log: any, idx: number) => (
                  <div key={idx} className="bg-slate-950/60 border border-slate-800/80 p-3 rounded-xl flex items-start space-x-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-200">{log.agent}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{log.thought}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-3">Synthesized Agent Recommendation</h4>
            <div className="text-sm text-slate-200 whitespace-pre-line leading-relaxed font-mono bg-slate-900/50 p-4 rounded-xl border border-slate-800">
              {running ? 'Agent swarm synthesizing recommendations...' : resultData?.result}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ==========================================================
   2. AI JOB MATCHER & 1-CLICK TAILOR
   ========================================================== */
function JobMatcher({ showToast }: { showToast: (msg: string) => void }) {
  const [selectedJob, setSelectedJob] = useState<any>(null);
  const [matchResult, setMatchResult] = useState<any>(null);
  const [loadingMatch, setLoadingMatch] = useState(false);

  const sampleJobs = [
    {
      id: 1,
      title: 'Senior AI Full-Stack Engineer',
      company: 'OpenAI Ecosystem Partner',
      location: 'San Francisco, CA (Remote)',
      salary: '$190k - $240k + Equity',
      matchScore: 96,
      skills: ['React', 'TypeScript', 'Python', 'FastAPI', 'LangChain', 'PostgreSQL'],
      description: 'Build autonomous multi-agent workflows and scalable full-stack interfaces connecting LLMs with enterprise systems.'
    },
    {
      id: 2,
      title: 'Senior ML Systems Engineer',
      company: 'Anthropic Research Labs',
      location: 'New York, NY (Hybrid)',
      salary: '$210k - $270k',
      matchScore: 92,
      skills: ['Python', 'Docker', 'AWS', 'Vector DB', 'PyTorch', 'REST APIs'],
      description: 'Scale RAG pipelines and low-latency inference services serving millions of active developers.'
    },
    {
      id: 3,
      title: 'Staff Full-Stack & Agent Developer',
      company: 'Scale AI',
      location: 'Remote (US)',
      salary: '$200k - $250k',
      matchScore: 89,
      skills: ['React', 'Node.js', 'PostgreSQL', 'LangGraph', 'TypeScript'],
      description: 'Lead the frontend and backend orchestration of autonomous evaluation agents for frontier AI models.'
    },
    {
      id: 4,
      title: 'Principal Software Architect',
      company: 'Vercel Enterprise',
      location: 'Remote',
      salary: '$220k - $280k',
      matchScore: 85,
      skills: ['Next.js', 'TypeScript', 'Cloud Architecture', 'PostgreSQL', 'GraphQL'],
      description: 'Design next-generation web application frameworks and serverless execution runtimes.'
    }
  ];

  const analyzeMatch = async (job: any) => {
    setSelectedJob(job);
    setLoadingMatch(true);
    try {
      const res = await fetch('/api/jobs/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobTitle: job.title,
          company: job.company,
          jobDesc: job.description,
          userResume: 'Experienced Full-Stack & AI Engineer with Python, FastAPI, React.js, TypeScript, PostgreSQL, LangChain, LangGraph.'
        })
      });
      const data = await res.json();
      setMatchResult(data);
      showToast(`Analyzed match for ${job.company}!`);
    } catch (err) {
      showToast('Error analyzing job match');
    } finally {
      setLoadingMatch(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Job List */}
      <div className="lg:col-span-7 space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <Briefcase className="w-5 h-5 text-indigo-400" />
            <span>Curated AI Job Matches (500+ Scanned)</span>
          </h2>
          <span className="text-xs bg-indigo-500/10 text-indigo-300 px-3 py-1 rounded-full border border-indigo-500/20">Updated 10m ago</span>
        </div>

        <div className="space-y-4">
          {sampleJobs.map((job) => (
            <div 
              key={job.id}
              onClick={() => analyzeMatch(job)}
              className={`p-6 rounded-2xl border transition-all cursor-pointer backdrop-blur ${
                selectedJob?.id === job.id
                  ? 'bg-indigo-950/40 border-indigo-500/60 shadow-lg shadow-indigo-500/10'
                  : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">{job.title}</h3>
                  <p className="text-sm font-medium text-indigo-300">{job.company} • <span className="text-slate-400">{job.location}</span></p>
                </div>
                <div className="flex items-center space-x-1 px-3 py-1 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold text-sm">
                  <Sparkles className="w-4 h-4" />
                  <span>{job.matchScore}% Match</span>
                </div>
              </div>
              <p className="text-xs text-slate-300 mb-4 line-clamp-2">{job.description}</p>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {job.skills.map((s, i) => (
                    <span key={i} className="text-[11px] bg-slate-800 text-slate-300 px-2.5 py-0.5 rounded-md border border-slate-700 font-mono">
                      {s}
                    </span>
                  ))}
                </div>
                <span className="text-xs font-semibold text-emerald-400">{job.salary}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Match Details & Tailored Cover Letter Panel */}
      <div className="lg:col-span-5">
        <div className="sticky top-28 bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-2xl backdrop-blur">
          {selectedJob ? (
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
                <div>
                  <h3 className="font-bold text-white text-base">{selectedJob.title}</h3>
                  <p className="text-xs text-indigo-300">{selectedJob.company}</p>
                </div>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(matchResult?.tailoredCoverLetter || '');
                    showToast('Cover letter copied to clipboard!');
                  }}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-3 py-2 rounded-xl font-medium transition-all shadow"
                >
                  Copy Cover Letter
                </button>
              </div>

              {loadingMatch ? (
                <div className="py-20 text-center space-y-3">
                  <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin mx-auto" />
                  <p className="text-xs text-slate-400">AI generating match breakdown & customized cover letter...</p>
                </div>
              ) : matchResult ? (
                <div className="space-y-6">
                  {/* Match Breakdown */}
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">AI Match Breakdown</h4>
                    <div className="space-y-2">
                      <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-xs text-slate-300 flex items-center justify-between">
                        <span>Skills Alignment</span>
                        <span className="text-emerald-400 font-bold">{matchResult.matchBreakdown?.skillsMatch}</span>
                      </div>
                      <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-xs text-slate-300 flex items-center justify-between">
                        <span>Experience Level</span>
                        <span className="text-indigo-400 font-bold">{matchResult.matchBreakdown?.experienceMatch}</span>
                      </div>
                      <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-xs text-slate-300 flex items-center justify-between">
                        <span>Culture & Stack Fit</span>
                        <span className="text-violet-400 font-bold">{matchResult.matchBreakdown?.cultureFit}</span>
                      </div>
                    </div>
                  </div>

                  {/* Tailored Cover Letter */}
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Tailored AI Cover Letter</h4>
                    <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl text-xs text-slate-300 whitespace-pre-line leading-relaxed font-mono max-h-80 overflow-y-auto">
                      {matchResult.tailoredCoverLetter}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="py-24 text-center space-y-3">
              <Sparkles className="w-10 h-10 text-indigo-400/50 mx-auto" />
              <p className="text-sm font-medium text-slate-300">Select any job posting on the left</p>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">CareerPilot will instantly generate deep match analytics and a customized cover letter.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================
   3. RESUME ARCHITECT & ATS SCANNER
   ========================================================== */
function ResumeArchitect({ showToast }: { showToast: (msg: string) => void }) {
  const [resumeText, setResumeText] = useState(
`Piyush Nagbansi - Senior Software Engineer & AI Systems Architect
Skills: Python, FastAPI, React.js, TypeScript, PostgreSQL, LangChain, LangGraph, OpenAI, Google Gemini, Docker, AWS.
Experience:
- Built CareerPilot AI assisting 500+ users with personalized job search and career guidance.
- Integrated LLM agents with 15+ tools for job search, resume analysis, and application tracking.
- Implemented RAG pipelines to retrieve relevant information from 200+ resumes and job descriptions.
- Added conversational memory and structured outputs for personalized AI recommendations.`
  );
  const [jobDesc, setJobDesc] = useState('Looking for a Senior Full-Stack Engineer with React, TypeScript, Python, and RAG/LLM experience.');
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);

  const runScan = async () => {
    setScanning(true);
    try {
      const res = await fetch('/api/resume/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText, jobDescription: jobDesc })
      });
      const data = await res.json();
      setScanResult(data);
      showToast('ATS Scan complete!');
    } catch (err) {
      showToast('Error during ATS scan');
    } finally {
      setScanning(false);
    }
  };

  useEffect(() => {
    runScan();
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Input Section */}
      <div className="lg:col-span-6 space-y-6">
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-2xl backdrop-blur space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <FileText className="w-5 h-5 text-indigo-400" />
              <span>Resume & Target Description</span>
            </h3>
            <button
              onClick={runScan}
              disabled={scanning}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-4 py-2 rounded-xl font-medium transition-all flex items-center space-x-2 shadow"
            >
              {scanning ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
              <span>Run ATS Scan</span>
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Your Resume Content</label>
            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              rows={8}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Target Job Description</label>
            <textarea
              value={jobDesc}
              onChange={(e) => setJobDesc(e.target.value)}
              rows={4}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>
      </div>

      {/* ATS Results & Rewrites */}
      <div className="lg:col-span-6 space-y-6">
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-2xl backdrop-blur space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">ATS Compatibility & Optimization</h3>
            {scanResult && (
              <div className="flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-xl">
                <span className="text-xs text-emerald-400 font-bold">ATS Score:</span>
                <span className="text-lg font-extrabold text-emerald-400">{scanResult.atsScore}%</span>
              </div>
            )}
          </div>

          {scanning ? (
            <div className="py-24 text-center space-y-3">
              <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin mx-auto" />
              <p className="text-xs text-slate-400">Scanning keyword density and formatting hierarchy...</p>
            </div>
          ) : scanResult ? (
            <div className="space-y-6">
              {/* Missing Keywords */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">Missing High-Value Keywords</h4>
                <div className="flex flex-wrap gap-2">
                  {scanResult.missingKeywords?.map((kw: string, i: number) => (
                    <span key={i} className="text-xs bg-amber-500/10 text-amber-300 border border-amber-500/20 px-3 py-1 rounded-lg font-mono">
                      +{kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* STAR Rewrites */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-2">STAR-Method Bullet Point Rewrites</h4>
                <div className="space-y-3">
                  {scanResult.rewrittenBullets?.map((bullet: string, i: number) => (
                    <div key={i} className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl text-xs text-slate-200 flex items-start space-x-3">
                      <Sparkles className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                      <span className="font-mono">{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================
   4. MOCK INTERVIEWER & VOICE/TEXT COACH
   ========================================================== */
function MockInterviewer({ showToast }: { showToast: (msg: string) => void }) {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hello! I am your AI Technical & Behavioral Interviewer. We are simulating an interview for a Senior Full-Stock & AI Engineer position. To get started, could you walk me through a challenging architectural decision you made recently?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [evaluation, setEvaluation] = useState<any>({ clarity: 90, confidence: 92, starAdherence: 85 });

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const newMsgs = [...messages, { role: 'user', content: input }];
    setMessages(newMsgs);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/interview/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMsgs, role: 'Senior AI Full-Stack Engineer' })
      });
      const data = await res.json();
      setMessages([...newMsgs, { role: 'assistant', content: data.reply }]);
      if (data.evaluation) setEvaluation(data.evaluation);
    } catch (err) {
      showToast('Error communicating with AI interviewer');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Chat / Interview window */}
      <div className="lg:col-span-8 bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-2xl backdrop-blur flex flex-col h-[650px]">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Mic className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Live AI Mock Interviewer</h3>
              <p className="text-xs text-slate-400">Senior AI Engineer Roleplay Session</p>
            </div>
          </div>
          <span className="flex items-center space-x-1.5 text-xs px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Active Session</span>
          </span>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                m.role === 'user'
                  ? 'bg-indigo-600 text-white rounded-br-none shadow-lg'
                  : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-bl-none font-mono'
              }`}>
                {m.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl text-xs text-indigo-400 flex items-center space-x-2">
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Interviewer is evaluating your response...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input form */}
        <form onSubmit={sendMessage} className="mt-4 pt-4 border-t border-slate-800 flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your answer (or explain using STAR method)..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-indigo-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-3 rounded-xl font-semibold flex items-center space-x-2 transition-all shadow"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Real-time Metrics Sidebar */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-2xl backdrop-blur space-y-6">
          <h3 className="text-base font-bold text-white flex items-center space-x-2">
            <Award className="w-5 h-5 text-indigo-400" />
            <span>Real-Time Performance Analytics</span>
          </h3>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-300">Clarity & Articulation</span>
                <span className="text-indigo-400">{evaluation.clarity}%</span>
              </div>
              <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${evaluation.clarity}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-300">Professional Confidence</span>
                <span className="text-emerald-400">{evaluation.confidence}%</span>
              </div>
              <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${evaluation.confidence}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-300">STAR Method Adherence</span>
                <span className="text-violet-400">{evaluation.starAdherence}%</span>
              </div>
              <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                <div className="bg-violet-500 h-full rounded-full" style={{ width: `${evaluation.starAdherence}%` }}></div>
              </div>
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-2">Coach Feedback Tip</h4>
            <p className="text-xs text-slate-300 leading-relaxed font-mono">
              "Great structured delivery. Ensure you quantify the exact latency reduction or performance gain when discussing system architectures."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================
   5. APPLICATION TRACKER & KANBAN BOARD
   ========================================================== */
function ApplicationTracker({ showToast }: { showToast: (msg: string) => void }) {
  const [columns, setColumns] = useState([
    { id: 'wishlist', title: 'Wishlist', apps: [{ id: 1, title: 'AI Engineer', company: 'Anthropic', salary: '$220k' }] },
    { id: 'applied', title: 'Applied', apps: [{ id: 2, title: 'Senior Full-Stack', company: 'OpenAI', salary: '$200k' }] },
    { id: 'interviewing', title: 'Interviewing', apps: [{ id: 3, title: 'Staff Engineer', company: 'Scale AI', salary: '$240k' }] },
    { id: 'offer', title: 'Offers', apps: [{ id: 4, title: 'Principal AI Dev', company: 'Vercel', salary: '$250k' }] }
  ]);

  const [newTitle, setNewTitle] = useState('');
  const [newCompany, setNewCompany] = useState('');

  const addApp = () => {
    if (!newTitle || !newCompany) return;
    const newColumns = [...columns];
    newColumns[0].apps.push({ id: Date.now(), title: newTitle, company: newCompany, salary: '$190k' });
    setColumns(newColumns);
    setNewTitle('');
    setNewCompany('');
    showToast('Application added to Wishlist!');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/80 p-6 rounded-3xl border border-slate-800 backdrop-blur">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <Kanban className="w-5 h-5 text-indigo-400" />
            <span>Autonomous Application Kanban Tracker</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">Manage active applications with automated AI follow-up assistant.</p>
        </div>
        
        <div className="flex gap-2 w-full sm:w-auto">
          <input
            type="text"
            placeholder="Role Title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
          />
          <input
            type="text"
            placeholder="Company Name"
            value={newCompany}
            onChange={(e) => setNewCompany(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
          />
          <button
            onClick={addApp}
            className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-4 py-2 rounded-xl font-medium transition-all shadow flex items-center space-x-1"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {columns.map((col) => (
          <div key={col.id} className="bg-slate-900/60 border border-slate-800 rounded-3xl p-5 backdrop-blur flex flex-col min-h-[500px]">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
              <h3 className="font-bold text-white text-sm">{col.title}</h3>
              <span className="text-xs bg-slate-800 px-2.5 py-0.5 rounded-full text-indigo-400 font-mono">
                {col.apps.length}
              </span>
            </div>

            <div className="space-y-3 flex-1">
              {col.apps.map((app) => (
                <div key={app.id} className="bg-slate-950 border border-slate-800/80 p-4 rounded-2xl shadow hover:border-slate-700 transition-all">
                  <h4 className="font-bold text-white text-sm mb-1">{app.title}</h4>
                  <p className="text-xs text-indigo-300 font-medium mb-3">{app.company}</p>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-900">
                    <span className="text-emerald-400 font-bold">{app.salary}</span>
                    <button 
                      onClick={() => showToast(`AI Auto-follow up drafted for ${app.company}!`)}
                      className="text-indigo-400 hover:underline"
                    >
                      AI Follow-up
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==========================================================
   6. SALARY NEGOTIATOR & COMPENSATION ADVISOR
   ========================================================== */
function SalaryNegotiator({ showToast }: { showToast: (msg: string) => void }) {
  const [role, setRole] = useState('Senior AI Full-Stack Engineer');
  const [location, setLocation] = useState('San Francisco, CA / Remote');
  const [currentOffer, setCurrentOffer] = useState('$180,000 base + 0.1% equity');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const calculateNegotiation = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/salary/negotiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role, location, currentOffer })
      });
      const data = await res.json();
      setResult(data);
      showToast('Salary strategy generated!');
    } catch (err) {
      showToast('Error generating negotiation strategy');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    calculateNegotiation();
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-2xl backdrop-blur space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center space-x-2">
          <DollarSign className="w-5 h-5 text-indigo-400" />
          <span>Compensation Parameters</span>
        </h3>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Target Role</label>
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Location / Market</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Current Offer</label>
          <input
            type="text"
            value={currentOffer}
            onChange={(e) => setCurrentOffer(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-indigo-500"
          />
        </div>

        <button
          onClick={calculateNegotiation}
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2 text-xs"
        >
          {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          <span>Generate AI Negotiation Strategy</span>
        </button>
      </div>

      <div className="lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-2xl backdrop-blur space-y-6">
        <h3 className="text-lg font-bold text-white">AI Compensation Intelligence</h3>

        {loading ? (
          <div className="py-24 text-center space-y-3">
            <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin mx-auto" />
            <p className="text-xs text-slate-400">Benchmarking market rates across 500+ tech companies...</p>
          </div>
        ) : result ? (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl">
                <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Market Range</span>
                <p className="text-lg font-bold text-emerald-400 mt-1">{result.marketRange}</p>
              </div>
              <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl">
                <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Recommended Target Ask</span>
                <p className="text-lg font-bold text-indigo-400 mt-1">{result.targetAsk}</p>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Persuasive Counter-Offer Script</h4>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(result.negotiationScript || '');
                    showToast('Negotiation script copied to clipboard!');
                  }}
                  className="text-indigo-400 hover:underline text-xs font-medium"
                >
                  Copy Script
                </button>
              </div>
              <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl text-xs text-slate-300 whitespace-pre-line leading-relaxed font-mono max-h-96 overflow-y-auto">
                {result.negotiationScript}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
