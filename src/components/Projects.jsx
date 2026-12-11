import { motion } from 'framer-motion';
import { ArrowUpRight, GithubLogo, CheckCircle, Info, PhoneCall, Waveform, Warning, Lightning } from '@phosphor-icons/react';
import { projects } from '../data/projects';
import {
  SiReact, SiLaravel, SiTailwindcss, SiMysql, SiInertia, SiTypescript, SiShopify, SiJavascript,
  SiPostgresql, SiNextdotjs, SiPython, SiFastapi, SiCss,
} from 'react-icons/si';
import { FaCode, FaRobot, FaDatabase, FaCreditCard, FaDiagramProject } from 'react-icons/fa6';

const techIcons = {
  React: <SiReact className="text-[#61DAFB]" />,
  Laravel: <SiLaravel className="text-[#FF2D20]" />,
  'Tailwind CSS': <SiTailwindcss className="text-[#38BDF8]" />,
  MySQL: <SiMysql className="text-[#4479A1]" />,
  PostgreSQL: <SiPostgresql className="text-[#4169E1]" />,
  'Inertia.js': <SiInertia className="text-[#9553E9]" />,
  TypeScript: <SiTypescript className="text-[#3178C6]" />,
  'Gemini AI': <FaRobot className="text-[#8AB4F8]" />,
  Shopify: <SiShopify className="text-[#7AB55C]" />,
  Liquid: <SiShopify className="text-[#7AB55C]" />,
  JavaScript: <SiJavascript className="text-[#F7DF1E]" />,
  CSS: <SiCss className="text-[#2965F1]" />,
  'REST API': <FaDatabase className="text-[#FF6C37]" />,
  Safepay: <FaCreditCard className="text-[#22C55E]" />,
  'Next.js': <SiNextdotjs className="text-white" />,
  Python: <SiPython className="text-[#FFD43B]" />,
  FastAPI: <SiFastapi className="text-[#05998B]" />,
  LangGraph: <FaDiagramProject className="text-[#A78BFA]" />,
};

const domain = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

/** A desktop screenshot in a browser frame, with the phone view over its corner. */
function Screens({ project }) {
  return (
    <div className="relative pb-8 sm:pb-10 sm:pr-10">
      <div className="rounded-xl sm:rounded-2xl overflow-hidden border border-white/10 bg-[#0d1530] shadow-2xl shadow-black/50">
        <div className="flex items-center gap-2 px-3 sm:px-4 h-8 sm:h-10 bg-[#111a38] border-b border-white/5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
          {project.liveLink && (
            <span className="ml-3 flex-1 max-w-xs truncate text-[10px] sm:text-xs text-gray-400 bg-white/5 rounded-md px-3 py-1">
              {domain(project.liveLink)}
            </span>
          )}
          {project.liveLink && (
            <span className="ml-auto flex items-center gap-1.5 rounded-full bg-green-500/10 border border-green-500/30 px-2.5 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-green-300">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" /> Live
            </span>
          )}
        </div>
        <img
          src={project.images.desktop}
          alt={`${project.title} on a laptop screen`}
          width="1600"
          height="1000"
          loading="lazy"
          className="w-full aspect-[16/10] object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <div className="absolute right-0 bottom-0 w-[24%] min-w-[92px] rounded-[1.1rem] sm:rounded-[1.6rem] border-[5px] sm:border-[7px] border-[#05091a] bg-[#05091a] shadow-2xl shadow-black/60 overflow-hidden">
        <img
          src={project.images.mobile}
          alt={`${project.title} on a phone`}
          width="600"
          height="1298"
          loading="lazy"
          className="w-full aspect-[9/19.5] object-cover object-top rounded-[0.8rem] sm:rounded-[1.1rem]"
        />
      </div>
    </div>
  );
}

/** Orvello has no public demo, so it shows what a confirmation call looks like. */
function CallVisual() {
  const lines = [
    { who: 'agent', text: 'Assalam o alaikum! Main Orvello store se bol rahi hoon. Aap ka order #1042, 2 items, Rs 4,850, kal deliver hoga. Kya main confirm kar doon?' },
    { who: 'customer', text: 'Haan ji, confirm kar dein. Bas address mein flat number 12 likh dein.' },
    { who: 'agent', text: 'Zaroor. Flat 12 add kar diya hai, aur order confirm ho gaya. Shukriya!' },
  ];
  return (
    <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#0f1a3a] to-[#0a1128] shadow-2xl shadow-black/50 overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
            <PhoneCall size={20} weight="duotone" />
          </span>
          <div>
            <div className="text-sm font-semibold text-white">AI confirmation call</div>
            <div className="text-xs text-gray-400">Order #1042 · Cash on Delivery</div>
          </div>
        </div>
        <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-400/10 rounded-full px-3 py-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live
        </span>
      </div>
      <div className="p-5 space-y-3">
        {lines.map((line, i) => (
          <div key={i} className={`flex ${line.who === 'customer' ? 'justify-end' : 'justify-start'}`}>
            <p
              className={`max-w-[85%] text-[13px] leading-relaxed rounded-2xl px-4 py-2.5 ${
                line.who === 'customer' ? 'bg-royal text-white rounded-br-md' : 'bg-white/[0.06] text-gray-200 rounded-bl-md'
              }`}
            >
              {line.text}
            </p>
          </div>
        ))}
        <div className="flex items-center gap-2 pt-1 text-gray-500">
          <Waveform size={20} className="text-emerald-400" />
          <div className="flex items-end gap-[3px] h-5">
            {[6, 12, 18, 9, 15, 20, 11, 7, 16, 10, 5, 13, 19, 8, 14].map((h, i) => (
              <span key={i} className="w-[3px] rounded-full bg-emerald-400/60" style={{ height: h }} />
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 border-t border-white/5 text-center">
        {[['Speech to text', 'Whisper'], ['Understanding', 'LLM + LangGraph'], ['Voice', 'ElevenLabs']].map(([k, v]) => (
          <div key={k} className="py-3 px-2 border-r last:border-r-0 border-white/5">
            <div className="text-[10px] uppercase tracking-wider text-gray-500">{k}</div>
            <div className="text-xs sm:text-sm text-white mt-0.5">{v}</div>
          </div>
        ))}
      </div>
      <div className="absolute -bottom-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />
    </div>
  );
}

function ProjectRow({ project, index }) {
  const flip = index % 2 === 1;
  const number = String(index + 1).padStart(2, '0');

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.05] via-white/[0.02] to-transparent p-5 sm:p-8 lg:p-10 overflow-hidden hover:border-royal/40 transition-colors duration-500"
    >
      {/* Big faded number and a glow that wakes up on hover */}
      <span className={`absolute -bottom-12 ${flip ? 'left-4' : 'right-4'} font-serif font-bold text-[9rem] sm:text-[12rem] leading-none text-white/[0.03] select-none pointer-events-none`} aria-hidden>
        {number}
      </span>
      <div className={`absolute -bottom-32 ${flip ? '-right-32' : '-left-32'} w-96 h-96 rounded-full bg-royal/0 group-hover:bg-royal/15 blur-[100px] transition-colors duration-700 pointer-events-none`} aria-hidden />

      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
          {project.images ? <Screens project={project} /> : <CallVisual />}
        </div>

        <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
          <div className="flex items-center gap-3 mb-3">
            <span className="font-serif text-xl text-royal">{number}</span>
            <span className="h-px w-8 bg-royal/40" />
            <span className="text-[11px] uppercase tracking-[0.2em] text-blue-300 font-semibold">{project.category}</span>
          </div>

          <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-3">{project.title}</h3>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-6">{project.tagline}</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-3 mb-6">
            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider font-bold text-rose-300 mb-1.5">
                <Warning size={14} weight="fill" /> The problem
              </div>
              <p className="text-[13px] text-gray-400 leading-relaxed">{project.problem}</p>
            </div>
            <div className="rounded-2xl bg-royal/[0.08] border border-royal/25 p-4">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider font-bold text-blue-300 mb-1.5">
                <Lightning size={14} weight="fill" /> What I built
              </div>
              <p className="text-[13px] text-gray-300 leading-relaxed">{project.solution}</p>
            </div>
          </div>

          <ul className="space-y-2.5 mb-6">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5 text-sm text-gray-300">
                <CheckCircle size={18} weight="fill" className="text-royal shrink-0 mt-0.5" />
                {h}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 mb-7">
            {project.stack.map((tech) => (
              <span key={tech} className="inline-flex items-center gap-1.5 text-xs text-gray-300 bg-white/[0.04] border border-white/10 rounded-full px-3 py-1.5 hover:border-white/25 transition-colors">
                {techIcons[tech] || <FaCode className="text-gray-400" />}
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noreferrer"
                className="group/btn inline-flex items-center gap-2 bg-royal hover:bg-blue-500 text-white text-sm font-semibold px-6 py-3 rounded-full transition-all shadow-lg shadow-royal/30 hover:shadow-royal/50"
              >
                Open live demo <ArrowUpRight weight="bold" className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </a>
            )}
            <a
              href={project.githubLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-white/15 hover:border-white/40 hover:bg-white/5 text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors"
            >
              <GithubLogo size={18} weight="fill" /> View code
            </a>
          </div>

          {project.demoNote && (
            <p className="mt-4 flex items-start gap-2 text-xs text-gray-500 leading-relaxed">
              <Info size={15} className="shrink-0 mt-px" />
              {project.demoNote}
            </p>
          )}
        </div>
      </div>
    </motion.article>
  );
}

const Projects = () => (
  <section id="projects" className="py-20 md:py-28 bg-navy relative overflow-hidden">
    <div className="absolute top-40 -left-40 w-[500px] h-[500px] bg-royal/10 blur-[140px] rounded-full pointer-events-none" />
    <div className="absolute bottom-40 -right-40 w-[500px] h-[500px] bg-royal/10 blur-[140px] rounded-full pointer-events-none" />

    <div className="max-w-7xl mx-auto px-5 md:px-12 relative z-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 md:mb-20 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="flex items-center space-x-3 md:space-x-4 mb-3 md:mb-4">
            <div className="h-[1px] w-8 md:w-12 bg-royal" />
            <span className="text-royal font-sans text-xs md:text-sm tracking-widest uppercase font-semibold">Featured Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white">Products I've built and shipped</h2>
          <p className="mt-4 text-gray-400 max-w-2xl">
            Real, working products, each one live or open source. Click through, try the demos, and read the code.
          </p>
        </motion.div>

        <a
          href="https://github.com/saad-dev-1"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors font-medium text-sm md:text-base group shrink-0"
        >
          <GithubLogo size={20} weight="fill" />
          <span>All code on GitHub</span>
          <ArrowUpRight weight="bold" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </div>

      <div className="space-y-10 md:space-y-14">
        {projects.map((project, index) => (
          <ProjectRow key={project.slug} project={project} index={index} />
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
