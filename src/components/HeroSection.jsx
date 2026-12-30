import { useState, useEffect } from 'react';
import { Github, Linkedin, ArrowDown, Mail, Download } from 'lucide-react';

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-xl font-bold text-white tracking-tight">
          MLM<span className="text-emerald-400">.</span>
        </div>

        <div className="hidden md:flex gap-8 items-center">
          {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-zinc-400 hover:text-white transition-colors duration-200 text-sm font-medium"
            >
              {item}
            </a>
          ))}

          {/* Download CV (right corner) */}
          <a
            href="/Modou_Lamin_Minteh_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-400 text-black px-4 py-2 rounded-lg text-sm font-semibold hover:scale-105 transition-transform"
            aria-label="Download CV"
          >
            <Download className="w-4 h-4" /> CV
          </a>
        </div>

        {/* mobile menu placeholder */}
        <div className="md:hidden text-zinc-300 text-sm">Menu</div>
      </div>
    </nav>
  );
};

export default function HeroSection() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    // subtle background parallax for decorative blobs
    function onMove(e) {
      const blobs = document.querySelectorAll('.hero-blob');
      blobs.forEach((b, i) => {
        const speed = 0.02 + i * 0.01;
        const x = (e.clientX - window.innerWidth / 2) * speed;
        const y = (e.clientY - window.innerHeight / 2) * speed;
        b.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
    }
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  function handleMove(e) {
    const card = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - card.left) / card.width - 0.5;
    const y = (e.clientY - card.top) / card.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 10 });
  }
  function handleLeave() {
    setTilt({ rx: 0, ry: 0 });
  }

  return (
    <div className="bg-black text-white min-h-screen relative">
      <Nav />

      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* decorative blobs */}
        <div className="absolute -left-32 -top-28 w-96 h-96 rounded-full bg-gradient-to-tr from-purple-700/30 to-transparent hero-blob filter blur-3xl opacity-70 animate-[floaty_8s_ease-in-out_infinite]" />
        <div className="absolute -right-40 -bottom-36 w-80 h-80 rounded-full bg-gradient-to-br from-emerald-500/20 to-transparent hero-blob filter blur-3xl opacity-60 animate-[floaty_10s_ease-in-out_infinite]" />

        {/* subtle grid overlay */}
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(0deg,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="text-xs text-zinc-400 font-medium">Available for freelance</span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight">
                Hi, I'm <span className="block text-emerald-400">Modou Lamin Minteh</span>
              </h1>

              <p className="text-lg text-zinc-400 max-w-xl">
                Junior Full-Stack Developer building responsive, maintainable applications with React, Next.js, Node.js, Express, SQL, and Prisma.
              </p>

              <div className="flex flex-wrap gap-4 pt-6">
                <a
                  href="#projects"
                  className="px-6 py-3 bg-white text-black rounded-lg font-medium hover:bg-zinc-100 transition-colors"
                >
                  View My Work
                </a>

                <a
                  href="/Modou_Lamin_Minteh_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 border border-zinc-800 rounded-lg font-medium hover:bg-zinc-900/50 transition-colors inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4" /> Download CV
                </a>

                <a
                  href="#contact"
                  className="px-6 py-3 rounded-lg font-medium border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors"
                >
                  Let's Talk
                </a>
              </div>

              <div className="flex items-center gap-4 pt-6">
                <a
                  href="https://github.com/Dev-Minteh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 flex items-center justify-center rounded-full border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 transition-all"
                  aria-label="GitHub profile"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/modou-lamin-minteh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 flex items-center justify-center rounded-full border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 transition-all"
                  aria-label="LinkedIn profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="mailto:latehminteh@gmail.com"
                  className="w-11 h-11 flex items-center justify-center rounded-full border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 transition-all"
                  aria-label="Send email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right content - interactive portrait */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div
                onMouseMove={handleMove}
                onMouseLeave={handleLeave}
                className="relative w-80 h-80 rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900/30 cursor-pointer transition-transform"
                style={{
                  transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.rx || tilt.ry ? 1.02 : 1})`,
                }}
                aria-label="portrait"
              >
                <img
                  src="/images/my_image.jpg"
                  alt="Modou Lamin Minteh"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />

                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute -top-6 -left-6 w-28 h-28 rounded-full bg-emerald-400/8 blur-2xl" />
                </div>

                <div className="absolute -bottom-4 -right-4 px-3 py-2 bg-emerald-400 text-black rounded-lg font-semibold text-sm shadow-lg transform translate-y-2">
                  React • Node.js
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
          <ArrowDown className="w-5 h-5 text-zinc-600 animate-bounce" />
          <span className="text-xs text-zinc-600">scroll</span>
        </div>
      </section>

      {/* Stats strip */}
      <section className="relative border-t border-zinc-900 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { number: '3', label: 'Programme Stages' },
              { number: '3', label: 'CV Projects' },
              { number: '1', label: 'Internship' },
              { number: '20+', label: 'Technologies' },
            ].map((stat, i) => (
              <div key={i} className="text-center space-y-2">
                <div className="text-4xl md:text-5xl font-bold text-white">{stat.number}</div>
                <div className="text-zinc-500 text-sm font-medium uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes floaty { 0%{ transform: translateY(0) } 50%{ transform: translateY(-8px) } 100%{ transform: translateY(0) } }
      `}</style>
    </div>
  );
}