// =====================================================
// SHASHANK DAKSH — PORTFOLIO DATA
// Edit this file to update all content globally
// =====================================================

const PortfolioData = {

  meta: {
    name: "Shashank Daksh",
    tagline: "Building code by day. Breaking hearts on stage by night. Lost in space always.",
    github: "willgags",
    instagram: "willgags",
    githubOrg: "Shak-Corp",
    email: "shashankk_daksh@protonmail.com",
    location: "India 🇮🇳"
  },

  skills: [
    { name: "Python",       icon: "🐍", level: 90, color: "#3776ab" },
    { name: "C",            icon: "⚙️", level: 82, color: "#a8b9cc" },
    { name: "Java",         icon: "☕", level: 78, color: "#f89820" },
    { name: "JavaScript",   icon: "🌐", level: 85, color: "#f7df1e" },
    { name: "HTML/CSS",     icon: "🎨", level: 92, color: "#e34f26" },
    { name: "Cybersecurity",icon: "🔐", level: 80, color: "#39ff14" },
    { name: "Linux",        icon: "🐧", level: 83, color: "#fcc624" },
    { name: "Git",          icon: "🌿", level: 88, color: "#f05032" },
    { name: "React",        icon: "⚛️", level: 75, color: "#61dafb" },
    { name: "Node.js",      icon: "🟢", level: 72, color: "#339933" },
    { name: "SQL",          icon: "🗄️", level: 70, color: "#00618a" },
    { name: "Bash",         icon: "💻", level: 79, color: "#4eaa25" },
    { name: "Networking",   icon: "📡", level: 76, color: "#7b2fff" },
    { name: "Docker",       icon: "🐳", level: 65, color: "#2496ed" },
  ],

  projects: [
    {
      id: "p1",
      title: "ShadowNet Scanner",
      tag: "// CYBERSEC",
      desc: "A Python-based network reconnaissance tool with port scanning, banner grabbing, and vulnerability fingerprinting. Runs stealth mode by default.",
      stack: ["Python", "Scapy", "Nmap API", "Linux"],
      github: "https://github.com/willgags",
      live: null
    },
    {
      id: "p2",
      title: "MicDrop",
      tag: "// WEB APP",
      desc: "A web platform for stand-up comedians to upload sets, get audience ratings, and track their comedic evolution over time. Built during a 48-hour hackathon.",
      stack: ["React", "Node.js", "MongoDB", "Express"],
      github: "https://github.com/willgags",
      live: null
    },
    {
      id: "p3",
      title: "PyBot Automation Suite",
      tag: "// AUTOMATION",
      desc: "A modular Python automation framework for repetitive tasks: web scraping, file management, email automation, and more. Plug-and-play architecture.",
      stack: ["Python", "Selenium", "BeautifulSoup", "SMTP"],
      github: "https://github.com/willgags",
      live: null
    },
    {
      id: "p4",
      title: "C Data Structures Library",
      tag: "// SYSTEMS",
      desc: "A hand-crafted C library implementing advanced data structures: AVL trees, skip lists, bloom filters, and more — all with O(n) analysis docs.",
      stack: ["C", "GCC", "Make", "Valgrind"],
      github: "https://github.com/willgags",
      live: null
    },
    {
      id: "p5",
      title: "LyricForge",
      tag: "// CREATIVE",
      desc: "A songwriter's companion app. Type a mood, get chord progressions and rhyme suggestions. Powered by a custom NLP pipeline built in Python.",
      stack: ["Python", "NLP", "JavaScript", "REST API"],
      github: "https://github.com/willgags",
      live: null
    },
    {
      id: "p6",
      title: "Shak-Corp Dev Blog",
      tag: "// WRITING",
      desc: "Technical blog covering security research, dev adventures, and the occasional ridiculous comedy-meets-code post. Fully static, blazing fast.",
      stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      github: "https://github.com/willgags",
      live: null
    },
  ]
};

// Persist to localStorage for edit persistence
function saveData() {
  localStorage.setItem('sd_portfolio_data', JSON.stringify(PortfolioData));
}
function loadData() {
  const saved = localStorage.getItem('sd_portfolio_data');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      Object.assign(PortfolioData.skills, parsed.skills || PortfolioData.skills);
      if (parsed.projects) PortfolioData.projects = parsed.projects;
      if (parsed.skills)   PortfolioData.skills   = parsed.skills;
    } catch(e) { /* use defaults */ }
  }
}
loadData();
