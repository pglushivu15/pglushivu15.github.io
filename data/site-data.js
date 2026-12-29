/**
 * ============================================================================
 * AI JOBS STATION × BETTER EXPLAINER — CENTRAL DATA FILE
 * ============================================================================
 * Update this single file daily to add new Job Apply Links, Prep PDFs,
 * YouTube videos, or Instagram Reels across the entire website.
 */

window.SITE_DATA = {
  brand: {
    primaryName: "AI Jobs Station",
    secondaryName: "Better Explainer",
    tagline: "Daily Verified Hiring Dispatches, Prep Dossiers & Visual Tech Explainers.",
    lastUpdated: "29 Dec 2026 • 09:00 IST",
    socials: {
      aiJobsInsta: "https://instagram.com/",
      aiJobsYoutube: "https://youtube.com/",
      explainerInsta: "https://instagram.com/",
      explainerYoutube: "https://youtube.com/",
      telegram: "https://t.me/",
      github: "https://github.com/pglushivu15"
    }
  },

  /**
   * DAILY JOB APPLY LINKS
   * Add newest jobs at the top.
   * categories: "AI & ML" | "Software Dev" | "Fresher / 2025-27" | "Internship" | "Data & Cloud"
   * status: "LIVE" | "HOT" | "CLOSING SOON"
   */
  jobs: [
    {
      id: "DEP-101",
      title: "Associate AI / ML Engineer",
      company: "TCS Research & AI",
      location: "Noida / Bengaluru (Hybrid)",
      batch: "2025 / 2026 / 2027",
      ctc: "₹7.0 – 11.5 LPA",
      category: "AI & ML",
      status: "HOT",
      postedDate: "Today",
      reelRef: "Reel #142 • AI Hiring Wave",
      tags: ["Python", "LLMs", "PyTorch", "Fresher Friendly"],
      applyUrl: "https://www.tcs.com/careers",
      prepTip: "Focus on Python data structures, basic transformer concepts, and 1 deployed LLM project on your resume."
    },
    {
      id: "DEP-102",
      title: "Software Engineer — Graduate Trainee",
      company: "Capgemini India",
      location: "Pan India",
      batch: "2025 / 2026",
      ctc: "₹4.25 – 7.5 LPA",
      category: "Fresher / 2025-27",
      status: "LIVE",
      postedDate: "Today",
      reelRef: "Reel #141 • 3 Off-Campus Drives",
      tags: ["Java / Python", "SQL", "Aptitude", "Off-Campus"],
      applyUrl: "https://www.capgemini.com/in-en/careers/",
      prepTip: "Clear the gamified aptitude round + 2 medium DSA coding questions. Practice pseudo-code dry runs."
    },
    {
      id: "DEP-103",
      title: "Generative AI & Automation Intern",
      company: "Microsoft India (Garage)",
      location: "Hyderabad / Remote",
      batch: "2026 / 2027",
      ctc: "₹85,000 / month",
      category: "Internship",
      status: "HOT",
      postedDate: "Today",
      reelRef: "Reel #140 • Paid AI Internships",
      tags: ["Agents", "TypeScript", "Azure AI", "PPO Eligible"],
      applyUrl: "https://careers.microsoft.com/",
      prepTip: "Show a working GitHub repo with agentic workflows or RAG evaluation metrics."
    },
    {
      id: "DEP-104",
      title: "System Engineer & Specialist Programmer",
      company: "Infosys",
      location: "Bengaluru / Pune / Mysore",
      batch: "2024 / 2025 / 2026",
      ctc: "₹3.6 – 9.5 LPA",
      category: "Fresher / 2025-27",
      status: "LIVE",
      postedDate: "Yesterday",
      reelRef: "Reel #139 • Direct Apply Alert",
      tags: ["DSA", "DBMS", "OOPs", "Mass Hiring"],
      applyUrl: "https://www.infosys.com/careers/",
      prepTip: "For Specialist Programmer (9.5 LPA), practice dynamic programming, graphs, and greedy algorithms."
    },
    {
      id: "DEP-105",
      title: "Junior Full-Stack Developer (AI Tools)",
      company: "HCLTech × Red Hat",
      location: "Noida Sector 135 / Chennai",
      batch: "2025 / 2026",
      ctc: "₹5.5 – 8.0 LPA",
      category: "Software Dev",
      status: "LIVE",
      postedDate: "Yesterday",
      reelRef: "Reel #138 • Noida Hiring Alert",
      tags: ["React", "Node.js", "Linux", "Docker"],
      applyUrl: "https://www.hcltech.com/careers",
      prepTip: "Expect REST API design, Git fundamentals, and Linux CLI basics in technical round 1."
    },
    {
      id: "DEP-106",
      title: "Data & Cloud Analyst (Fresher)",
      company: "Accenture India",
      location: "Gurugram / Mumbai / BLR",
      batch: "2025 / 2026",
      ctc: "₹4.5 – 6.5 LPA",
      category: "Data & Cloud",
      status: "CLOSING SOON",
      postedDate: "2 Days Ago",
      reelRef: "Reel #137 • High-Selection Drive",
      tags: ["SQL", "Power BI", "Python", "AWS Basics"],
      applyUrl: "https://www.accenture.com/in-en/careers",
      prepTip: "Master SQL joins, window functions, and communication round fluency."
    },
    {
      id: "DEP-107",
      title: "Prompt & AI Evaluation Engineer",
      company: "Wipro AI360",
      location: "Remote / Hybrid",
      batch: "Any Graduate (2024–2026)",
      ctc: "₹6.0 – 9.0 LPA",
      category: "AI & ML",
      status: "LIVE",
      postedDate: "2 Days Ago",
      reelRef: "Reel #136 • Non-Coding + AI Roles",
      tags: ["Prompting", "RLHF", "Python", "Eval"],
      applyUrl: "https://careers.wipro.com/",
      prepTip: "Know how to write structured rubrics, spot hallucinations, and test edge cases systematically."
    }
  ],

  /**
   * PREPARATION MATERIALS (PDFs, CHEATSHEETS, ROADMAPS)
   * Put your real PDF files inside /assets/docs/ and reference them here.
   */
  resources: [
    {
      id: "DOC-01",
      title: "ATS-Proof Tech & AI Resume Blueprint (2026)",
      category: "Resume & ATS",
      format: "PDF / Printable",
      pages: "14 Pages",
      level: "All Levels",
      featured: true,
      description: "Exact bullet-point formula, action verbs, and 90+ ATS score checklist used to clear off-campus shortlisting.",
      fileUrl: "assets/docs/ats-resume-blueprint.html",
      updated: "Dec 2026"
    },
    {
      id: "DOC-02",
      title: "Top 75 Blind-Style DSA Patterns for Freshers",
      category: "DSA & Coding",
      format: "PDF / Guide",
      pages: "28 Pages",
      level: "Beginner → Mid",
      featured: true,
      description: "Sliding window, two pointers, trees, and DP templates with time-complexity cheatsheet for OA rounds.",
      fileUrl: "assets/docs/dsa-75-patterns.html",
      updated: "Dec 2026"
    },
    {
      id: "DOC-03",
      title: "AI & LLM Interview Master Dossier (RAG + Agents)",
      category: "AI & Prompt Eng",
      format: "PDF / Dossier",
      pages: "22 Pages",
      level: "Intermediate",
      featured: true,
      description: "Embeddings, vector DBs, context windows, function calling, and real system design questions asked in 2026.",
      fileUrl: "assets/docs/ai-llm-interview-dossier.html",
      updated: "Dec 2026"
    },
    {
      id: "DOC-04",
      title: "SQL + Aptitude + HR Rapid Revision Pack",
      category: "HR & Aptitude",
      format: "PDF / Cheatsheet",
      pages: "18 Pages",
      level: "Fresher",
      featured: false,
      description: "30 most-repeated SQL queries, quantitative shortcuts, and crisp STAR-method HR answers.",
      fileUrl: "assets/docs/ats-resume-blueprint.html",
      updated: "Dec 2026"
    },
    {
      id: "DOC-05",
      title: "Cold Email & LinkedIn Referral Scripts",
      category: "Resume & ATS",
      format: "Template Pack",
      pages: "9 Scripts",
      level: "All Levels",
      featured: false,
      description: "Copy-paste outreach messages that actually get replies from hiring managers and engineers.",
      fileUrl: "assets/docs/ats-resume-blueprint.html",
      updated: "Dec 2026"
    },
    {
      id: "DOC-06",
      title: "30-Day AI Engineer Roadmap (Zero to Portfolio)",
      category: "AI & Prompt Eng",
      format: "Roadmap PDF",
      pages: "12 Pages",
      level: "Beginner",
      featured: false,
      description: "Day-by-day syllabus with 3 standout portfolio projects you can host free on GitHub.",
      fileUrl: "assets/docs/ai-llm-interview-dossier.html",
      updated: "Dec 2026"
    }
  ],

  /**
   * VIDEO & REEL FEED (AI JOBS STATION + BETTER EXPLAINER)
   */
  videos: [
    {
      id: "VID-01",
      channel: "AI Jobs Station",
      platform: "Instagram Reel",
      duration: "0:58",
      title: "5 Hidden AI & Fresher Drives Open Right Now (Direct Links)",
      summary: "Step-by-step walkthrough of eligibility, package breakdown, and the exact resume keywords needed.",
      watchUrl: "https://instagram.com/",
      tag: "HIRING ALERT"
    },
    {
      id: "VID-02",
      channel: "AI Jobs Station",
      platform: "YouTube Short",
      duration: "1:12",
      title: "Why 80% Fresher Resumes Get Auto-Rejected in 6 Seconds",
      summary: "Live teardown of a real resume before & after fixing ATS parsing and impact metrics.",
      watchUrl: "https://youtube.com/",
      tag: "RESUME FIX"
    },
    {
      id: "VID-03",
      channel: "AI Jobs Station",
      platform: "YouTube Video",
      duration: "11:40",
      title: "Complete Off-Campus Strategy for 2025–2027 Batches",
      summary: "How to combine daily job portals, referral DMs, and GitHub proof-of-work to land interviews.",
      watchUrl: "https://youtube.com/",
      tag: "ROADMAP"
    },
    {
      id: "VID-04",
      channel: "Better Explainer",
      platform: "YouTube Video",
      duration: "8:24",
      title: "How AI Agents Actually Think — Visual 3D Breakdown",
      summary: "No hype, no jargon: watch tool calls, memory loops, and reasoning happen frame by frame.",
      watchUrl: "https://youtube.com/",
      tag: "3D EXPLAINER"
    },
    {
      id: "VID-05",
      channel: "Better Explainer",
      platform: "Instagram Reel",
      duration: "1:05",
      title: "How One Message Travels Across the Planet in 80 Milliseconds",
      summary: "Subsea fiber cables, DNS routing, and packet switching explained in 65 visual seconds.",
      watchUrl: "https://instagram.com/",
      tag: "TECH VISUAL"
    },
    {
      id: "VID-06",
      channel: "Better Explainer",
      platform: "YouTube Short",
      duration: "0:54",
      title: "Why Electric Motors Beat Combustion Engines Inside Out",
      summary: "Cutaway visual comparison of torque curves, moving parts, and regenerative braking.",
      watchUrl: "https://youtube.com/",
      tag: "ENGINEERING"
    }
  ]
};
