import { useState } from 'react';
import { Code2, Database, Layers, Wrench } from 'lucide-react';
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiGithub,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiPrisma,
  SiPostgresql,
  SiGit,
  SiDocker,
  SiPostman,
  SiVercel,
  SiBootstrap,
} from "react-icons/si";

const skills = [
  {
    name: "HTML",
    level: 95,
    category: "core",
    icon: <SiHtml5 className="text-orange-500 text-5xl" />
  },
  {
    name: "CSS",
    level: 95,
    category: "core",
    icon: <SiCss3 className="text-blue-500 text-5xl" />,
  },
  {
    name: "JavaScript",
    level: 85,
    category: "core",
    icon: <SiJavascript className="text-yellow-400 text-5xl" />
  },
  {
    name: "TypeScript",
    level: 85,
    category: "core",
    icon: <SiTypescript className="text-blue-600 text-5xl" />
  },
  {
    name: "React",
    level: 90,
    category: "framework",
    icon: <SiReact className="text-cyan-500 text-5xl" />
  },
  {
    name: "Next.js",
    level: 85,
    category: "framework",
    icon: <SiNextdotjs className="text-black dark:text-white text-5xl" />
  },
  {
    name: "React Native",
    level: 75,
    category: "framework",
    icon: <SiReact className="text-cyan-400 text-5xl" />
  },
  {
    name: "Tailwind CSS",
    level: 90,
    category: "framework",
    icon: <SiTailwindcss className="text-sky-400 text-5xl" />,
  },
  {
    name: "Bootstrap",
    level: 75,
    category: "framework",
    icon: <SiBootstrap className="text-purple-500 text-5xl" />
  },
  {
    name: "Node.js",
    level: 85,
    category: "backend",
    icon: <SiNodedotjs className="text-green-500 text-5xl" />
  },
  {
    name: "Express.js",
    level: 85,
    category: "backend",
    icon: <SiExpress className="text-zinc-300 text-5xl" />
  },
  {
    name: "SQL",
    level: 80,
    category: "backend",
    icon: <SiPostgresql className="text-sky-500 text-5xl" />
  },
  {
    name: "Prisma ORM",
    level: 80,
    category: "backend",
    icon: <SiPrisma className="text-zinc-200 text-5xl" />
  },
  {
    name: "Git",
    level: 85,
    category: "tools",
    icon: <SiGit className="text-orange-500 text-5xl" />
  },
  {
    name: "GitHub",
    level: 85,
    category: "tools",
    icon: <SiGithub className="text-white text-5xl" />
  },
  {
    name: "Docker",
    level: 75,
    category: "tools",
    icon: <SiDocker className="text-blue-400 text-5xl" />
  },
  {
    name: "Postman",
    level: 75,
    category: "tools",
    icon: <SiPostman className="text-orange-400 text-5xl" />
  },
  {
    name: "Vercel",
    level: 80,
    category: "tools",
    icon: <SiVercel className="text-white text-5xl" />
  },
  {
    name: "REST API Development",
    level: 80,
    category: "backend",
    icon: <Code2 className="text-emerald-400 text-5xl" />
  },
  {
    name: "Responsive Design",
    level: 90,
    category: "core",
    icon: <Layers className="text-indigo-400 text-5xl" />
  },
  {
    name: "Code Review",
    level: 75,
    category: "tools",
    icon: <Wrench className="text-zinc-300 text-5xl" />
  },
  {
    name: "Testing & Debugging",
    level: 75,
    category: "tools",
    icon: <Wrench className="text-amber-400 text-5xl" />
  },
  {
    name: "Agentic Engineering",
    level: 75,
    category: "tools",
    icon: <Code2 className="text-purple-400 text-5xl" />
  },
];

const categories = [
  { id: 'all', label: 'All Skills', icon: <Layers className="w-4 h-4" /> },
  { id: 'core', label: 'Core', icon: <Code2 className="w-4 h-4" /> },
  { id: 'framework', label: 'Frameworks', icon: <Layers className="w-4 h-4" /> },
  { id: 'backend', label: 'Backend', icon: <Database className="w-4 h-4" /> },
  { id: 'tools', label: 'Tools', icon: <Wrench className="w-4 h-4" /> }
];

export default function Skills() {
  const [filter, setFilter] = useState('all');

  const filteredSkills = filter === 'all' 
    ? skills 
    : skills.filter(s => s.category === filter);

  const getSkillLevel = (level) => {
    if (level >= 90) return { label: 'Advanced', color: 'emerald' };
    if (level >= 75) return { label: 'Intermediate', color: 'blue' };
    return { label: 'Learning', color: 'purple' };
  };

  return (
    <section id="skills" className="relative py-32 bg-zinc-950 border-t border-zinc-900">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/50 mb-4">
            <Code2 className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-zinc-400 font-medium">Tech stack</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Skills & Technologies
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl">
            Tools and technologies I use to build responsive, maintainable web applications.
            Always learning and expanding my full-stack toolkit.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat.id
                  ? 'bg-white text-black'
                  : 'border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
              }`}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredSkills.map((skill, index) => {
            const levelInfo = getSkillLevel(skill.level);
            
            return (
              <div
                key={index}
                className="group relative p-6 rounded-2xl border border-zinc-800 bg-zinc-900/30 hover:bg-zinc-900/50 hover:border-zinc-700 transition-all duration-300"
              >
                {/* Skill Icon */}
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {skill.icon}
                </div>

                {/* Skill Name */}
                <h3 className="text-lg font-bold text-white mb-2">
                  {skill.name}
                </h3>

                {/* Level Badge */}
                <div className="mb-3">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    levelInfo.color === 'emerald' 
                      ? 'bg-emerald-400/10 text-emerald-400 border border-emerald-400/20'
                      : levelInfo.color === 'blue'
                      ? 'bg-blue-400/10 text-blue-400 border border-blue-400/20'
                      : 'bg-purple-400/10 text-purple-400 border border-purple-400/20'
                  }`}>
                    {levelInfo.label}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="relative h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="absolute h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full transition-all duration-1000 ease-out"
                    style={{ 
                      width: `${skill.level}%`,
                      animation: 'slideIn 1s ease-out'
                    }}
                  ></div>
                </div>

                {/* Percentage */}
                <div className="mt-2 text-right">
                  <span className="text-xs text-zinc-500 font-medium">
                    {skill.level}%
                  </span>
                </div>

                {/* Hover Effect Glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-400/0 to-emerald-600/0 group-hover:from-emerald-400/5 group-hover:to-emerald-600/5 transition-all duration-300 pointer-events-none"></div>
              </div>
            );
          })}
        </div>

        {/* Bottom Stats */}
        <div className="mt-20 pt-12 border-t border-zinc-900">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-white mb-2">
                {skills.length}+
              </div>
              <div className="text-sm text-zinc-400">Technologies</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-2">
                {skills.filter(s => s.level >= 90).length}
              </div>
              <div className="text-sm text-zinc-400">Advanced Skills</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-2">
                2+
              </div>
              <div className="text-sm text-zinc-400">Years Learning</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-2">
                Always
              </div>
              <div className="text-sm text-zinc-400">Growing</div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-zinc-400 mb-6">
            Interested in working together or want to see what I can build?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-black rounded-lg font-medium hover:bg-zinc-100 transition-colors"
          >
            Let's Connect
          </a>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            width: 0%;
          }
        }
      `}</style>
    </section>
  );
}
