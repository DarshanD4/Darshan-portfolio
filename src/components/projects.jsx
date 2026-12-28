import { useState } from "react";
import { motion } from "framer-motion";
import ProjectModal from "./ProjectModal";
import {
  EdprowiseMockup,
  LeaditMockup,
  WorkoutTrackerMockup,
  NetGapMockup,
  LipSyncMockup,
  FinanceTrackerMockup,
} from "./ProjectMockups";

function Projects() {
  const [activeProjectModal, setActiveProjectModal] = useState(null);

  const projects = [
    {
      id: "edprowise",
      title: "Edprowise",
      subtitle: "Enterprise Employee Management & ERP Platform",
      badge: "PROFESSIONAL PROJECT",
      productionTag: "Built in Production",
      timeline: "Jun 2026 – Sep 2026",
      role: "Flutter Developer",
      platform: "Cross-Platform (iOS, Android, Tablet)",
      status: "Active Production Deployment",
      architectureType: "Clean Modular Services",
      category: "Enterprise Mobile System",
      description:
        "Engineered the complete employee lifecycle platform in Flutter, covering mission-critical HR operations, payroll processing, and responsive layout scaling across all device form factors.",
      tech: [
        "Flutter",
        "Dart",
        "REST APIs",
        "Firebase",
        "State Management",
        "Responsive UI",
        "Payroll Engine",
      ],
      mockup: <EdprowiseMockup />,
      architecture: [
        { layer: "Frontend", name: "Flutter Client", tech: "Adaptive UI / Components" },
        { layer: "State", name: "Service Layer", tech: "ChangeNotifier / Repositories" },
        { layer: "Network", name: "REST API", tech: "HTTPS / JSON Serializers" },
        { layer: "Backend", name: "Enterprise Server", tech: "Auth / Business Rules" },
        { layer: "Storage", name: "Database", tech: "Cloud SQL & Document Store" },
      ],
      contributions: [
        "Full REST API integration across 20+ enterprise endpoints with error resilient caching.",
        "Engineered dynamic Payroll and Salary Slip modules with instant calculation and PDF export.",
        "Built comprehensive Attendance and Leave Management workflows with status tracking.",
        "Created LMS modules and interactive Timetable schedule views for institutional users.",
        "Implemented IT Declaration workflows with tax slab validation and document upload.",
        "Designed responsive layouts supporting seamless landscape and portrait phone/tablet adaptation.",
      ],
      features: [
        "Authentication & Role-Based Access Control (RBAC) for Employee and Manager personas.",
        "Dynamic Monthly Salary Slips with itemized deductions, gross pay, and IT declaration history.",
        "Biometric/Geofence-ready Clock-In/Clock-Out attendance tracking and absence regularization.",
        "Leave request submission, balance calculation, and hierarchical managerial approvals.",
        "Learning Management System (LMS) modules with coursework tracking and schedule timetables.",
      ],
      demo: null,
      code: null,
    },
    {
      id: "leadit",
      title: "Leadit",
      subtitle: "AI Lead & Opportunity Intelligence Platform (Client: ProFIM 360DT)",
      badge: "FREELANCE CLIENT PROJECT",
      productionTag: "Delivered for ProFIM 360DT · Live",
      timeline: "Nov 27 – Dec 17, 2026",
      role: "Freelance Full-Stack & AI Developer",
      platform: "Web (TypeScript + Cloudflare Workers)",
      status: "Live Production Deployment",
      architectureType: "Serverless Edge + Gemini AI",
      category: "B2B AI SaaS & Web Scraping",
      description:
        "Freelance B2B opportunity discovery and sales-strategy platform engineered for ProFIM 360DT (Coimbatore). Reads a client website URL or pitch to build an Ideal Customer Profile, locks discovery strictly to target cities, extracts decision-makers with verified phones and email provenance, computes a 7-factor fit score, and generates a 7-step sales funnel plus personalized outreach drafts.",
      tech: [
        "TypeScript",
        "Vite",
        "Tailwind CSS v4",
        "Cloudflare Workers",
        "Google Gemini AI",
        "Firebase Auth & Firestore",
        "Serper Maps & Search",
        "Google Sheets API v4",
      ],
      mockup: <LeaditMockup />,
      architecture: [
        { layer: "Frontend", name: "Web App + Vercel", tech: "TypeScript / Tailwind / Zod" },
        { layer: "Auth & DB", name: "Firebase Suite", tech: "RS256 Auth + Firestore CRM" },
        { layer: "Edge API", name: "Cloudflare Worker", tech: "JWT Guard + Edge Cache" },
        { layer: "Discovery", name: "Serper + Cheerio", tech: "City Lock & HTML Crawler" },
        { layer: "AI Engine", name: "Gemini Flash-Lite", tech: "7-Factor Score & Funnel" },
      ],
      buildTimeline: [
        {
          phase: "Phase 1 — MVP Foundation & Web Extraction",
          date: "Nov 27, 2026",
          milestone:
            "Set up Cloudflare Worker + TypeScript web scaffold, Firebase Auth/Firestore rules, City/Country search lock, Serper Maps + Search pages 1–3, and deep /about leadership & LinkedIn extraction.",
        },
        {
          phase: "Phase 2 — Opportunity Intelligence Engine 2.0",
          date: "Nov 30, 2026",
          milestone:
            "Built Natural-Language & Client-URL ICP Builder, 7-factor opportunity scoring (0–100), Observed Facts vs. AI Hypotheses separation, Outreach Studio, and two-way Google Sheets sync.",
        },
        {
          phase: "Phase 3 — UX Audit, Identity & Cloud Lavender UI",
          date: "Dec 1, 2026",
          milestone:
            "Completed desktop/mobile responsiveness audit, wired real signed-in user sender identity into outreach drafts with 1-click mailto: launch, and unified the UI under a 4-pastel Cloud Lavender design system.",
        },
        {
          phase: "Phase 4 — Rebrand, Live Deploy & Client Validation",
          date: "Dec 2 – Dec 17, 2026",
          milestone:
            "Deployed backend Worker to Cloudflare Workers and frontend to Vercel, designed custom app icons/favicons, validated ProFIM 360DT (Coimbatore) production discovery workflow, and delivered full documentation.",
        },
      ],
      contributions: [
        "Built automated Client-URL ICP Builder (POST /api/icp) extracting target industries, buyer roles, and signals from live sites like profim360.com.",
        "Implemented strict city-only discovery combining Serper Google Maps, Web Search, and a Cheerio crawler under Cloudflare's 50-subrequest free-tier cap.",
        "Engineered role-ranked decision-maker extraction with phone numbers (tel:, +91), 5-tier email provenance badges, and LinkedIn profile matching.",
        "Designed transparent 7-factor scoring (0–100) that strictly separates source-cited Observed Facts from AI Hypotheses.",
        "Created Outreach Studio generating signed Cold Emails, LinkedIn DMs, and Call Scripts with Cloud Firestore CRM persistence and Google Sheets sync.",
        "Secured backend endpoints with stateless RS256 Firebase JWT verification and Cloudflare Edge Cache (30m search / 4h site TTL).",
      ],
      features: [
        "Client URL to Auto-ICP Extraction & Strict City-Only Geography Lock (e.g., Coimbatore, India).",
        "Real-time NDJSON streaming telemetry tracking Domains, Sites Scraped, Pages Read, Emails, and Phones Found.",
        "Expandable 7-Step Sales & Marketing Funnel per company (Awareness -> Stakeholders -> Pain Diagnosis -> Outreach -> Qualification -> Demo -> Pilot).",
        "Protected CRM Workspace in Cloud Firestore with pipeline stages, notes, CSV export, and two-way Google Sheets v4 sync.",
      ],
      demo: "https://leadit-kappa.vercel.app/",
      demoLabel: "Open Live App",
      code: null,
    },
    {
      id: "workout-engine",
      title: "Workout Tracker",
      subtitle: "Hybrid Workout & Nutrition Engine with Crash-Proof Recovery",
      badge: "FLAGSHIP APPLICATION",
      productionTag: "0ms Offline Resilience · Fold & Flip Ready",
      timeline: "Oct 2026",
      role: "Lead Full-Stack Mobile Architect",
      platform: "Flutter 3.x (Android, iOS, Foldables, Tablets)",
      status: "Production-Grade Architecture",
      architectureType: "Local-First Cache + Async Supabase RLS",
      category: "Mobile Architecture & Health Tech",
      description:
        "A local-first, privacy-focused Flutter & Supabase fitness ecosystem engineered for 0ms offline resilience, crash-proof workout recovery across OS process termination, bank-grade private visual transformation vault with HMAC signed tokens, and adaptive multi-form-factor hardware (Foldables & Flips).",
      tech: [
        "Flutter 3.x",
        "Dart 3",
        "Supabase",
        "PostgreSQL",
        "Row Level Security (RLS)",
        "SharedPreferences",
        "HMAC Signed URLs",
        "Shimmer Skeletons",
      ],
      mockup: <WorkoutTrackerMockup />,
      architecture: [
        { layer: "Presentation", name: "Responsive UI", tech: "Fold & Flip Constraint Layout" },
        { layer: "Local Cache", name: "SharedPreferences", tech: "0ms Read/Write & JSON Serialization" },
        { layer: "Auto-Save", name: "WorkoutDraftService", tech: "15s Heartbeat State Recovery" },
        { layer: "Backend", name: "Supabase DB", tech: "PostgreSQL & Row-Level Security" },
        { layer: "Vault", name: "Private Storage", tech: "HMAC Signed Tokens (60m TTL)" },
      ],
      contributions: [
        "Engineered 0ms local-first caching with SharedPreferences, dispatching background sync to Supabase without UI blocking.",
        "Architected crash-proof workout auto-save engine serializing live set data, reps, and stopwatch every 15s to survive OS process kills.",
        "Designed bank-grade private transformation vault leveraging private Supabase storage buckets and 60-minute HMAC signed URLs.",
        "Built anti-bloat Exercise Library with choice-based equipment selector, collapsing duplicate database entries.",
        "Implemented multi-form-factor layout constraints supporting standard phones, Galaxy Z Fold tablets, and Z Flip devices.",
        "Developed same-day metric aggregator preventing two-a-day sessions from breaking weekly streak algorithms.",
        "Created 10 custom shimmer skeletons eliminating Cumulative Layout Shift (CLS = 0) during network fetches.",
      ],
      features: [
        "Crash-Proof Workout Auto-Save & 1-Tap Active Session Resumption across sudden phone calls or background OS kills.",
        "Choice-Based Equipment Swapping: Unified exercise cards with 1-tap Barbell/Dumbbell/Machine choice chips.",
        "Bank-Grade Visual Vault: Encrypted progress photos rendered in-memory via HMAC signed tokens with zero public URL exposure.",
        "Multi-Form-Factor Adaptation: Custom ConstrainedBox and keyboard-safe viewports tailored for Galaxy Z Fold and Flip hardware.",
        "Macro & Calorie Tracker: 25+ 1-tap food presets, live deficit/surplus indicators, and daily hydration logging.",
        "Same-Day Metric Aggregator: Intelligently calculates two-a-day workouts without corrupting consistency algorithms.",
      ],
      demo: "https://drive.google.com/file/d/1gxjp9bbQLCsp0-_MCGWGWl6lNlL7W3nS/view?usp=drive_link",
      code: null,
    },
    {
      id: "netgap",
      title: "NetGap",
      subtitle: "Mindset-Based Entrepreneur Community & AI Matchmaking",
      badge: "STARTUP PROJECT",
      productionTag: "Real-World Product",
      timeline: "2025 – 2026",
      role: "Mobile Engineer & Co-Founder",
      platform: "Flutter (Android & iOS)",
      status: "Beta Testing",
      architectureType: "Client-Cloud Realtime",
      category: "Social Platform & AI Engine",
      description:
        "A mindset-driven mobile community platform engineered in Flutter for entrepreneurs. Integrates Gemini AI for contextual peer matching, real-time Supabase feeds, and collaborative founder channels.",
      tech: ["Flutter", "Dart", "Supabase", "Gemini AI", "REST APIs", "Node.js", "PostgreSQL"],
      mockup: <NetGapMockup />,
      architecture: [
        { layer: "Mobile", name: "Flutter App", tech: "Dart / Navigation" },
        { layer: "Realtime", name: "Supabase Client", tech: "WebSockets & Channels" },
        { layer: "AI Match", name: "Gemini AI Model", tech: "User Taxonomy Embedding" },
        { layer: "Backend", name: "PostgreSQL DB", tech: "Row Level Security (RLS)" },
      ],
      contributions: [
        "Engineered 12+ reactive mobile views with custom gestures and real-time state listeners.",
        "Implemented Gemini AI prompting pipeline to evaluate founder mindsets and suggest synergies.",
        "Built Supabase PostgreSQL schema with Row-Level Security and instant WebSocket chat delivery.",
        "Integrated dynamic community feeds, content bookmarking, and peer direct messaging.",
      ],
      features: [
        "AI Mindset Matching algorithm calculating percentage compatibility between entrepreneurs.",
        "Instant messaging and thread discussions with optimistic UI updates.",
        "Curated founder knowledge feeds with peer validation metrics.",
      ],
      demo: "https://drive.google.com/file/d/1mXtIi4Ulm4UhhC_sgtDDhB80cA-kqhhq/view?usp=sharing",
      code: null,
    },
    {
      id: "lipsync",
      title: "LipSync Deepfake Detector",
      subtitle: "Audio-Visual Temporal Anomaly Verification AI",
      badge: "RESEARCH & AI MODEL",
      productionTag: "85% Verified Accuracy",
      timeline: "Dec 2025 – Jan 2026",
      role: "AI / Deep Learning Researcher",
      platform: "Python / PyTorch Framework",
      status: "Benchmark Validated",
      architectureType: "Dual-Stream Neural Network",
      category: "Computer Vision & Deep Learning",
      description:
        "A dual-stream deep learning CNN and Bidirectional LSTM network that analyzes phoneme-viseme temporal misalignments to detect synthetic lip-sync manipulations with verified 85% accuracy.",
      tech: ["PyTorch", "CNN", "LSTM", "Computer Vision", "OpenCV", "Python", "Librosa"],
      mockup: <LipSyncMockup />,
      architecture: [
        { layer: "Video", name: "Facial Landmark Mesh", tech: "OpenCV / dlib 68-pts" },
        { layer: "Audio", name: "MFCC Spectrogram", tech: "Librosa Audio Pipeline" },
        { layer: "Model", name: "CNN + Bi-LSTM", tech: "Temporal Feature Fusion" },
        { layer: "Decision", name: "Anomaly Classifier", tech: "Cross-Modal Contrastive Loss" },
      ],
      contributions: [
        "Formulated cross-modal temporal feature extractor correlating speech audio with lip movement.",
        "Trained CNN backbone to isolate fine-grained visual artifacts around mouth boundaries.",
        "Integrated Bidirectional LSTM cells to model temporal continuity across consecutive video frames.",
        "Achieved 85% verification accuracy across diverse open benchmark synthetic video datasets.",
      ],
      features: [
        "Dual-pipeline synchronous audio-visual extraction from raw MP4 media.",
        "Spatial bounding and crop normalization for speaker oral regions.",
        "Automated confidence metric and forgery heatmap overlay generator.",
      ],
      demo: "https://drive.google.com/file/d/130EktnODFbe3FtVFtZDG-q6JewUyPtiB/view?usp=sharing",
      code: "https://github.com/dharun18vk/cross_model_forgery",
    },
    {
      id: "finance",
      title: "Personal Finance Tracker",
      subtitle: "Offline-First Mobile Budget & Expense Analytics",
      badge: "MOBILE APPLICATION",
      productionTag: "Production MVP",
      timeline: "Aug 2024 – Sep 2024",
      role: "Flutter Mobile Developer",
      platform: "Flutter (Android & iOS)",
      status: "Completed & Deployed",
      architectureType: "Offline-First SQLite + Cloud",
      category: "Mobile Application",
      description:
        "Full-scale personal finance and expense analytics client built in Flutter with 8+ polished screens, Figma design system implementation, interactive charts, and local SQLite offline persistence.",
      tech: ["Flutter", "Dart", "Firebase", "SQLite", "Figma", "Charts"],
      mockup: <FinanceTrackerMockup />,
      architecture: [
        { layer: "UI / UX", name: "Flutter Screens", tech: "Figma Component System" },
        { layer: "Local DB", name: "SQLite Engine", tech: "Instant Offline Sync" },
        { layer: "Cloud", name: "Firebase Auth", tech: "Remote Account Backup" },
      ],
      contributions: [
        "Implemented 8+ interactive production screens designed originally in Figma.",
        "Engineered local SQLite caching so users can record financial entries without internet access.",
        "Created interactive category spending charts and monthly budget forecasts.",
        "Optimized UI render passes and eliminated frame drops for 60fps interaction.",
      ],
      features: [
        "Instant transaction logging with categorization (Food, Bills, Tech, Savings).",
        "Visual budget limit indicators with automated threshold alerts.",
        "Full offline functionality with automatic background cloud sync upon reconnection.",
      ],
      demo: "https://drive.google.com/file/d/1MO1gBZDc_1FvPEaRIuyEHIpJuwypH2PB/view?usp=sharing",
      code: "https://github.com/DarshanD4/PersonalFinanceTracker",
    },
  ];

  return (
    <section
      id="projects"
      className="py-24 px-4 sm:px-8 bg-slate-50/60 dark:bg-black border-t border-slate-200/70 dark:border-neutral-800 transition-colors duration-500"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">
            Selected Engineering Portfolio
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Featured Products & Systems
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
            Production mobile applications, enterprise ERP platforms, AI anomaly detectors, and responsive cross-platform architectures.
          </p>
        </div>

        {/* Alternating Feature Project Showcase */}
        <div className="space-y-12">
          {projects.map((project, index) => {
            const isReversed = index % 2 === 1;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="pro-card p-6 sm:p-10 bg-white dark:bg-neutral-900/80 hover:shadow-xl transition-all"
              >
                <div
                  className={`grid gap-8 lg:grid-cols-12 items-center ${
                    isReversed ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Text Details Column */}
                  <div
                    className={`lg:col-span-6 flex flex-col justify-between ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="flex flex-wrap items-center gap-2 mb-4">
                        <span className="px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/70 border border-sky-200 dark:border-sky-800 text-[11px] font-extrabold tracking-wider text-sky-700 dark:text-sky-300 uppercase">
                          {project.badge}
                        </span>

                        {project.productionTag && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            {project.productionTag}
                          </span>
                        )}

                        {project.timeline && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 text-[11px] font-mono font-bold text-slate-600 dark:text-slate-300">
                            {project.timeline}
                          </span>
                        )}
                      </div>

                      {/* Main Title & Subtitle */}
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-sm font-semibold text-sky-600 dark:text-sky-400 mt-1 mb-3">
                        {project.subtitle}
                      </p>

                      {/* Description */}
                      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-6">
                        {project.description}
                      </p>

                      {/* Tech Chips */}
                      <div className="flex flex-wrap gap-2 mb-8">
                        {project.tech.map((tag) => (
                          <span key={tag} className="tech-tag text-xs font-semibold">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-slate-100 dark:border-neutral-800">
                      <button
                        type="button"
                        onClick={() => setActiveProjectModal(project)}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl btn-theme-primary text-xs font-bold transition shadow-xs hover:shadow-md cursor-pointer"
                      >
                        <span>View Case Study</span>
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </button>

                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 dark:hover:bg-neutral-700 text-slate-900 dark:text-white text-xs font-bold transition"
                        >
                          <svg className="w-3.5 h-3.5 text-sky-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>{project.demoLabel || "View Demo"}</span>
                        </a>
                      )}

                      {project.code && (
                        <a
                          href={project.code}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-neutral-900 hover:bg-slate-50 dark:hover:bg-neutral-800 text-slate-900 dark:text-white border border-slate-200 dark:border-neutral-800 text-xs font-bold transition shadow-2xs"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                          </svg>
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Visual Mockup Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="relative group cursor-pointer" onClick={() => setActiveProjectModal(project)}>
                      {project.mockup}
                      <div className="absolute inset-0 rounded-2xl bg-sky-500/0 group-hover:bg-sky-500/5 transition-colors pointer-events-none" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Stack Game Bonus Showcase */}
        <div className="mt-12 p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 flex items-center justify-center text-sky-600 dark:text-sky-400 font-bold">
              3D
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-base font-bold text-slate-900 dark:text-white">
                  3D Isometric Stack Mobile Game
                </h4>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-slate-300 font-semibold">
                  Flutter Canvas & Physics
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Smooth arcade mechanics built with Flutter CustomPainter, 3D projection, and particle physics engines.
              </p>
            </div>
          </div>

          <a
            href="https://drive.google.com/file/d/1E8C0MZWOEh87k_q2hu7Ebufelaav7LPu/view?usp=drivesdk"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 dark:hover:bg-neutral-700 text-slate-900 dark:text-white text-xs font-bold transition shrink-0"
          >
            <span>Play Demo Video</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        isOpen={Boolean(activeProjectModal)}
        onClose={() => setActiveProjectModal(null)}
        project={activeProjectModal}
      />
    </section>
  );
}

export default Projects;