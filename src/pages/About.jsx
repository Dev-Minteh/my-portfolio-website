import { useState, useEffect } from "react";
import { Code2, BookOpen, Zap, Terminal, Sparkles, GraduationCap } from "lucide-react";

export default function About() {
  const [activeTab, setActiveTab] = useState("journey");
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const tabs = [
    { id: "journey", label: "My Journey" },
    { id: "skills", label: "What I Do" },
    { id: "values", label: "My Approach" },
  ];

  const journey = [
    {
      phase: "FDP1",
      title: "Frontend Development Foundations",
      tech: "HTML • CSS • JavaScript",
      status: "Completed",
      icon: <GraduationCap className="w-5 h-5" />,
    },
    {
      phase: "FDP2",
      title: "Modern Frontend Development",
      tech: "React • Tailwind CSS • TypeScript",
      status: "Completed",
      icon: <Code2 className="w-5 h-5" />,
    },
    {
      phase: "ASE300",
      title: "Agentic Software Engineering",
      tech: "Full-stack Development • Agentic Engineering",
      status: "In Progress",
      icon: <Terminal className="w-5 h-5" />,
    },
  ];

  const expertise = [
    {
      icon: <Code2 className="w-6 h-6" />,
      title: "Full-Stack Development",
      desc: "Building responsive React applications with Node.js, Express, SQL, and Prisma",
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "UI/UX Focus",
      desc: "Creating responsive interfaces that prioritize usability and accessibility",
    },
    {
      icon: <Terminal className="w-6 h-6" />,
      title: "Engineering Practices",
      desc: "Using Git workflows, code review, REST APIs, testing, and debugging",
    },
  ];

  useEffect(() => {
    function onMouseMove(e) {
      // subtle global parallax for background blobs
      const blobs = document.querySelectorAll(".blob");
      blobs.forEach((b, i) => {
        const speed = (i + 1) * 0.02;
        const x = (e.clientX - window.innerWidth / 2) * speed;
        const y = (e.clientY - window.innerHeight / 2) * speed;
        b.style.transform = `translate(${x}px, ${y}px)`;
      });
    }
    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  function handleImageMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const ry = x * 12;
    const rx = -y * 10;
    setTilt({ rx, ry });
  }
  function handleImageLeave() {
    setTilt({ rx: 0, ry: 0 });
  }

  return (
    <section id="about" className="relative py-28 bg-black text-white overflow-hidden">
      <style>{`
        .blob { transition: transform 300ms linear; will-change: transform; mix-blend-mode: screen; opacity: 0.8; filter: blur(60px); }
        .card-3d { transition: transform 360ms cubic-bezier(.2,.9,.25,1); transform-style: preserve-3d; will-change: transform; }
        .shine { background: linear-gradient(120deg, rgba(255,255,255,0.02), rgba(255,255,255,0.06) 40%, rgba(255,255,255,0.02)); mix-blend-mode: overlay; }
        @keyframes floaty { 0% { transform: translateY(0)} 50% { transform: translateY(-10px)} 100% { transform: translateY(0)} }
      `}</style>

      {/* decorative blobs */}
      <div className="absolute -left-24 -top-24 w-96 h-96 rounded-full bg-gradient-to-tr from-purple-700/30 to-transparent blob animate-[floaty_8s_ease-in-out_infinite]"></div>
      <div className="absolute -right-40 -bottom-32 w-80 h-80 rounded-full bg-gradient-to-br from-emerald-500/20 to-transparent blob animate-[floaty_10s_ease-in-out_infinite]"></div>

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/30 mb-4">
            <BookOpen className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-zinc-400 font-medium">Get to know me</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white">About Me</h2>
          <p className="text-zinc-400 max-w-2xl mt-3">
            Black canvas, neon highlights, interactive portrait — a playful but focused showcase of who I am and what I build.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: interactive image + stats */}
          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <div
                className="relative rounded-2xl overflow-hidden border border-zinc-800 card-3d shine"
                onMouseMove={handleImageMove}
                onMouseLeave={handleImageLeave}
                role="img"
                aria-label="portrait"
                style={{
                  transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.rx || tilt.ry ? 1.02 : 1})`,
                }}
              >
                <div className="absolute inset-0 bg-emerald-400/6" />
                <img
                  src="/images/my_image.jpg"
                  alt="Modou Lamin Minteh"
                  className="w-full h-[420px] object-cover"
                />
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute bottom-6 left-6 right-6 text-left">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-sm text-zinc-300">Studying at Jasseh Code Camp</span>
                    </div>
                    <p className="text-white font-semibold">Junior Full-Stack Developer</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/40">
                  <div className="text-3xl font-bold text-white mb-1">3</div>
                  <div className="text-sm text-zinc-400">Programme Stages</div>
                </div>
                <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/40">
                  <div className="text-3xl font-bold text-white mb-1">20+</div>
                  <div className="text-sm text-zinc-400">Technologies</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: tabs and content */}
          <div className="lg:col-span-7">
            <div className="flex gap-4 mb-8 border-b border-zinc-800">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-3 px-1 text-sm font-medium transition-colors relative ${activeTab === tab.id ? "text-white" : "text-zinc-500 hover:text-zinc-300"}`}
                  aria-pressed={activeTab === tab.id}
                >
                  {tab.label}
                  {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-400" />}
                </button>
              ))}
            </div>

            <div className="space-y-8">
              {activeTab === "journey" && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-5 rounded-xl border border-zinc-800 bg-gradient-to-br from-emerald-400/[0.04] to-zinc-900/30">
                      <div className="text-xs font-bold uppercase tracking-[0.12em] text-zinc-500 mb-3">
                        Professional Profile
                      </div>
                      <h3 className="text-base font-semibold text-white mb-2">
                        Junior Full-Stack Developer
                      </h3>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        I build responsive React applications and full-stack solutions using TypeScript, Node.js, Express, Prisma, and SQL, with a strong foundation in modern web technologies.
                      </p>
                    </div>

                    <div className="p-5 rounded-xl border border-zinc-800 bg-zinc-900/30">
                      <div className="text-xs font-bold uppercase tracking-[0.12em] text-zinc-500 mb-3">
                        Zigtech • Internship
                      </div>
                      <h3 className="text-base font-semibold text-white mb-2">
                        Software Developer Intern
                      </h3>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        Contributed to web and mobile development using Next.js and React Native with Git-based team workflows across staging and production environments.
                      </p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {["Next.js", "React Native", "Git"].map((tag) => (
                          <span key={tag} className="px-2.5 py-1 rounded-full border border-zinc-700 bg-zinc-900 text-[11px] text-zinc-300">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-white mb-3">
                      Jasseh Code Camp Learning Path
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {journey.map((item, i) => (
                        <div key={i} className="min-h-32 p-4 rounded-xl border border-zinc-800 bg-zinc-900/30">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold text-emerald-400">
                              {item.phase}
                            </span>
                            <span className={`text-[10px] px-2 py-1 rounded-full ${item.status === "Completed" ? "bg-emerald-400/10 text-emerald-400" : "bg-blue-400/10 text-blue-400"}`}>
                              {item.status}
                            </span>
                          </div>
                          <h4 className="text-sm font-semibold text-white mb-1.5">
                            {item.title}
                          </h4>
                          <p className="text-xs text-zinc-500 leading-relaxed">
                            {item.tech}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "skills" && (
                <div className="space-y-6">
                  <p className="text-zinc-300 text-lg leading-relaxed">
                    I build responsive, maintainable web applications across the frontend and backend. My focus combines modern development tools with practical engineering practices:
                  </p>

                  <div className="grid gap-6">
                    {expertise.map((item, i) => (
                      <div key={i} className="p-6 rounded-xl border border-zinc-800 bg-zinc-900/30 hover:border-zinc-700 transition-all group">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-lg bg-zinc-800 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-400/10 transition-colors">
                            {item.icon}
                          </div>
                          <div className="flex-1">
                            <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                            <p className="text-zinc-400 text-sm">{item.desc}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "values" && (
                <div className="space-y-6">
                  <p className="text-zinc-300 text-lg leading-relaxed">My approach is simple: write clean code, think about users, and always learn.</p>

                  <div className="space-y-4 mt-6">
                    {[
                      { title: "Always Learning", desc: "Stay curious and adopt new tools." },
                      { title: "Quality Over Speed", desc: "Maintainable, tested code wins." },
                      { title: "User-First Thinking", desc: "Every feature should improve the user experience." },
                      { title: "Collaborative Spirit", desc: "Great work comes from great teams." },
                    ].map((v, i) => (
                      <div key={i} className="p-5 rounded-xl border border-zinc-800 bg-zinc-900/30 hover:bg-zinc-900/50 transition-colors">
                        <div className="flex items-start gap-3">
                          <Zap className="w-5 h-5 text-emerald-400 mt-1 flex-shrink-0" />
                          <div>
                            <h3 className="text-white font-semibold mb-2">{v.title}</h3>
                            <p className="text-zinc-400 text-sm leading-relaxed">{v.desc}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 flex items-center gap-4">
              <a href="/Modou_Lamin_Minteh_CV.pdf" target="_blank" rel="noopener noreferrer" className="px-5 py-3 rounded-lg bg-emerald-400 text-black font-semibold hover:scale-105 transition-transform">Download CV</a>
              <a href="#projects" className="text-sm text-zinc-400 hover:text-zinc-200">See projects →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}