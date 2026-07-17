import Link from "next/link";

const features = [
  {
    icon: "🔬",
    title: "80% Hands-On Labs",
    description:
      "Learn by doing — not just reading. Every course is packed with guided labs, CTF challenges, and real-world projects.",
  },
  {
    icon: "🛡️",
    title: "Beginner-Friendly",
    description:
      "No prior experience needed. We start from the basics and build up to advanced techniques step by step.",
  },
  {
    icon: "🏗️",
    title: "Project-Based Learning",
    description:
      "Build real security tools, conduct penetration tests, and analyze malware in safe sandbox environments.",
  },
  {
    icon: "🎮",
    title: "Gamified Progress",
    description:
      "Earn XP, level up, unlock achievements, and maintain learning streaks to stay motivated.",
  },
  {
    icon: "📚",
    title: "Structured Curriculum",
    description:
      "Follow clear learning paths from fundamentals through specialization with industry-aligned content.",
  },
  {
    icon: "🔧",
    title: "Real Tools",
    description:
      "Work with Nmap, Wireshark, Burp Suite, Metasploit, and Python — the same tools professionals use daily.",
  },
];

const courses = [
  {
    title: "Cybersecurity Fundamentals",
    level: "Beginner",
    labs: 2,
    hours: 12,
    color: "from-emerald-500/20 to-emerald-500/5",
  },
  {
    title: "Linux for Hackers",
    level: "Beginner",
    labs: 1,
    hours: 16,
    color: "from-blue-500/20 to-blue-500/5",
  },
  {
    title: "Network Security & Analysis",
    level: "Beginner",
    labs: 1,
    hours: 14,
    color: "from-purple-500/20 to-purple-500/5",
  },
  {
    title: "Web Application Security",
    level: "Intermediate",
    labs: 2,
    hours: 20,
    color: "from-red-500/20 to-red-500/5",
  },
  {
    title: "Ethical Hacking & Pen Testing",
    level: "Intermediate",
    labs: 1,
    hours: 24,
    color: "from-amber-500/20 to-amber-500/5",
  },
  {
    title: "Python for Cybersecurity",
    level: "Beginner",
    labs: 1,
    hours: 15,
    color: "from-cyan-500/20 to-cyan-500/5",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-dark-950">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-950/80 backdrop-blur-xl border-b border-dark-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-cyber-400 to-cyber-600 rounded-lg flex items-center justify-center text-sm font-bold text-dark-950">
              CG
            </div>
            <span className="font-bold text-lg text-white">
              CyberGuard<span className="text-cyber-400"> Academy</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-dark-300 hover:text-white transition-colors text-sm font-medium"
            >
              Log In
            </Link>
            <Link
              href="/register"
              className="bg-cyber-500 hover:bg-cyber-600 text-dark-950 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
            >
              Start Learning Free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyber-500/10 via-transparent to-transparent" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-cyber-500/10 border border-cyber-500/20 rounded-full px-4 py-1.5 mb-6 text-sm text-cyber-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-500"></span>
            </span>
            80% Hands-On Labs — Learn By Doing
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Learn Cybersecurity
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-400 to-emerald-300">
              The Right Way
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-dark-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            A project-based cybersecurity platform for beginners. Master real
            security skills through hands-on labs, CTF challenges, and guided
            projects — not just theory.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="bg-cyber-500 hover:bg-cyber-600 text-dark-950 px-8 py-3.5 rounded-xl font-bold text-lg transition-all hover:shadow-lg hover:shadow-cyber-500/25"
            >
              Start Learning — It&apos;s Free
            </Link>
            <Link
              href="/login"
              className="bg-dark-800 hover:bg-dark-700 text-white border border-dark-700 px-8 py-3.5 rounded-xl font-bold text-lg transition-all"
            >
              Demo: demo@cyberguard.io
            </Link>
          </div>
          <p className="mt-4 text-dark-500 text-sm">
            Demo credentials: demo@cyberguard.io / password123
          </p>
        </div>

        {/* Terminal animation */}
        <div className="max-w-2xl mx-auto mt-16 relative z-10">
          <div className="bg-dark-900 rounded-xl border border-dark-700 overflow-hidden shadow-2xl">
            <div className="flex items-center gap-2 px-4 py-3 bg-dark-800 border-b border-dark-700">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              <span className="text-dark-400 text-xs ml-2 font-mono">
                cyberguard@academy ~ %
              </span>
            </div>
            <div className="p-5 font-mono text-sm space-y-2">
              <p>
                <span className="text-cyber-400">$</span>{" "}
                <span className="text-dark-300">nmap -sV 192.168.56.101</span>
              </p>
              <p className="text-dark-500">
                Starting Nmap 7.94 ( https://nmap.org )
              </p>
              <p className="text-dark-400">
                PORT &nbsp;&nbsp;&nbsp;&nbsp;STATE SERVICE &nbsp;&nbsp;VERSION
              </p>
              <p className="text-cyber-400">
                21/tcp &nbsp;&nbsp;open &nbsp;ftp &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;vsftpd
                2.3.4
              </p>
              <p className="text-cyber-400">
                22/tcp &nbsp;&nbsp;open &nbsp;ssh &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OpenSSH
                4.7p1
              </p>
              <p className="text-amber-400">
                80/tcp &nbsp;&nbsp;open &nbsp;http &nbsp;&nbsp;&nbsp;&nbsp;Apache
                2.2.8
              </p>
              <p className="text-red-400">
                3306/tcp open &nbsp;mysql &nbsp;&nbsp;&nbsp;MySQL 5.0.51a
              </p>
              <p className="text-dark-500 mt-2">
                Nmap done: 1 IP address (1 host up) scanned in 11.42s
              </p>
              <p>
                <span className="text-cyber-400">$</span>{" "}
                <span className="animate-pulse text-dark-300">▊</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-4">
            Why CyberGuard Academy?
          </h2>
          <p className="text-dark-400 text-center mb-12 max-w-2xl mx-auto">
            Built for beginners who want to break into cybersecurity with
            practical, hands-on skills — not just certifications.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-dark-900/50 border border-dark-800 rounded-xl p-6 hover:border-cyber-500/30 transition-all group"
              >
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-cyber-400 transition-colors">
                  {f.title}
                </h3>
                <p className="text-dark-400 text-sm leading-relaxed">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-900/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-4">
            Learning Paths
          </h2>
          <p className="text-dark-400 text-center mb-12 max-w-2xl mx-auto">
            Structured courses that take you from zero to hero with real
            projects at every step.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((c) => (
              <div
                key={c.title}
                className={`bg-gradient-to-br ${c.color} border border-dark-800 rounded-xl p-6 hover:border-dark-600 transition-all`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      c.level === "Beginner"
                        ? "bg-cyber-500/20 text-cyber-400"
                        : "bg-amber-500/20 text-amber-400"
                    }`}
                  >
                    {c.level}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">
                  {c.title}
                </h3>
                <div className="flex items-center gap-4 text-sm text-dark-400">
                  <span>🔬 {c.labs} labs</span>
                  <span>⏱️ {c.hours}h</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 bg-cyber-500 hover:bg-cyber-600 text-dark-950 px-6 py-3 rounded-xl font-semibold transition-all"
            >
              Explore All Courses →
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "8+", label: "Courses" },
              { value: "10+", label: "Hands-On Labs" },
              { value: "80%", label: "Lab Content" },
              { value: "Free", label: "To Start" },
            ].map((s) => (
              <div
                key={s.label}
                className="text-center bg-dark-900/50 border border-dark-800 rounded-xl p-6"
              >
                <div className="text-3xl font-bold text-cyber-400 mb-1">
                  {s.value}
                </div>
                <div className="text-sm text-dark-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center bg-gradient-to-br from-cyber-500/10 to-dark-900 border border-cyber-500/20 rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Your Cybersecurity Journey?
          </h2>
          <p className="text-dark-400 mb-8 max-w-xl mx-auto">
            Join thousands of beginners learning cybersecurity through hands-on
            projects. No prior experience required.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-cyber-500 hover:bg-cyber-600 text-dark-950 px-8 py-3.5 rounded-xl font-bold text-lg transition-all hover:shadow-lg hover:shadow-cyber-500/25"
          >
            Create Free Account →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-dark-800 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-br from-cyber-400 to-cyber-600 rounded flex items-center justify-center text-[10px] font-bold text-dark-950">
              CG
            </div>
            <span className="font-semibold text-sm text-dark-300">
              CyberGuard Academy
            </span>
          </div>
          <p className="text-dark-500 text-sm">
            © 2024 CyberGuard Academy. Learn. Hack. Defend.
          </p>
        </div>
      </footer>
    </div>
  );
}
