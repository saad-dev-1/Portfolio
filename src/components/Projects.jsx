import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, GithubLogo, Info, Warning, Check } from '@phosphor-icons/react';
import { projects } from '../data/projects';
import {
  SiReact, SiLaravel, SiTailwindcss, SiInertia, SiTypescript, SiShopify, SiJavascript,
  SiPostgresql, SiNextdotjs, SiPython, SiFastapi, SiCss,
} from 'react-icons/si';
import { FaCode, FaRobot, FaDatabase, FaCreditCard, FaDiagramProject } from 'react-icons/fa6';

const techIcons = {
  React: <SiReact className="text-[#61DAFB]" />,
  Laravel: <SiLaravel className="text-[#FF2D20]" />,
  'Tailwind CSS': <SiTailwindcss className="text-[#38BDF8]" />,
  PostgreSQL: <SiPostgresql className="text-[#6B8FF0]" />,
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

const EASE = [0.22, 1, 0.36, 1];
const domain = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');
const pad = (n) => String(n).padStart(2, '0');

/** The accent mixed toward white, for small text that must stay readable on navy. */
function tint(hex, amount = 0.45) {
  const n = parseInt(hex.slice(1), 16);
  const mix = (c) => Math.round(c + (255 - c) * amount);
  return `rgb(${mix(n >> 16)}, ${mix((n >> 8) & 255)}, ${mix(n & 255)})`;
}

/** Browser window with the chosen screen, and the four screens to pick from below it. */
function Screens({ project }) {
  const [active, setActive] = useState(0);
  const still = useReducedMotion();
  const shot = project.gallery[active];

  return (
    <div className="relative">
      <div className="absolute -inset-8 rounded-[3rem] blur-3xl opacity-60 pointer-events-none" style={{ background: `radial-gradient(60% 60% at 50% 40%, ${project.accent}33, transparent 70%)` }} aria-hidden />

      <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0d1530] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]">
        <div className="flex items-center gap-2 px-4 h-9 bg-[#111a38] border-b border-white/5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          <span className="mx-auto text-[11px] text-gray-400 bg-white/5 rounded-md px-3 py-0.5 truncate max-w-[60%]">{domain(project.liveLink)}</span>
          <span className="w-[42px]" aria-hidden />
        </div>
        <div className="relative aspect-[16/10] bg-[#0d1530]">
          <AnimatePresence initial={false}>
            <motion.img
              key={shot.src}
              src={shot.src}
              alt={`${project.title}: ${shot.label}`}
              width="1600"
              height="1000"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-left-top"
              initial={{ opacity: 0, scale: still ? 1 : 1.015 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
            />
          </AnimatePresence>
        </div>
      </div>

      <div className="relative grid grid-cols-4 gap-2 sm:gap-3 mt-3">
        {project.gallery.map((g, i) => {
          const on = i === active;
          return (
            <button
              key={g.src}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={on}
              aria-label={`Show ${g.label}`}
              className="group text-left focus:outline-none"
            >
              <span
                className={`block rounded-lg overflow-hidden border transition-all duration-300 ${on ? 'opacity-100' : 'opacity-55 border-white/10 group-hover:opacity-90 group-focus-visible:opacity-90'}`}
                style={on ? { borderColor: project.accent, boxShadow: `0 0 0 1px ${project.accent}` } : undefined}
              >
                <img src={g.src} alt="" width="1600" height="1000" loading="lazy" decoding="async" className="block w-full aspect-[16/10] object-cover object-left-top" />
              </span>
              <span className={`hidden sm:block mt-1.5 text-[11px] truncate transition-colors ${on ? 'text-white font-semibold' : 'text-gray-500 group-hover:text-gray-300'}`}>
                {g.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Story({ project, number }) {
  const accentText = tint(project.accent);
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="font-serif text-4xl md:text-5xl font-bold leading-none" style={{ color: accentText }}>{pad(number)}</span>
        <span className="h-px w-10 bg-white/20" />
        <span className="text-[11px] font-bold tracking-[0.2em] uppercase" style={{ color: accentText }}>{project.category}</span>
      </div>

      <h3 className="font-serif text-3xl md:text-4xl font-bold text-white mt-4">{project.title}</h3>
      <p className="text-gray-300 mt-3 text-[15px] md:text-base leading-relaxed">{project.tagline}</p>

      <div className="mt-5 rounded-xl border border-rose-400/20 bg-rose-500/[0.06] px-4 py-3.5">
        <p className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-widest uppercase text-rose-300">
          <Warning size={12} weight="fill" /> The problem
        </p>
        <p className="text-sm text-gray-300 mt-1.5 leading-relaxed">{project.problem}</p>
      </div>

      <ul className="mt-5 space-y-2.5">
        {project.highlights.map((h) => (
          <li key={h} className="flex gap-2.5 text-sm text-gray-300 leading-snug">
            <span className="mt-0.5 w-4 h-4 shrink-0 rounded-full grid place-items-center" style={{ background: `${project.accent}26`, color: accentText }}>
              <Check size={10} weight="bold" />
            </span>
            {h}
          </li>
        ))}
      </ul>

      <ul className="flex flex-wrap gap-1.5 mt-5" aria-label="Built with">
        {project.stack.map((tech) => (
          <li key={tech} className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-gray-300 bg-white/[0.04] border border-white/10 rounded-full px-2.5 py-1">
            {techIcons[tech] || <FaCode className="text-gray-400" />}
            {tech}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center gap-3 mt-6">
        <a
          href={project.liveLink}
          target="_blank"
          rel="noreferrer"
          className="group/btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[#0A1128] transition-transform hover:-translate-y-0.5"
          style={{ background: project.accent, boxShadow: `0 10px 30px -8px ${project.accent}99` }}
        >
          Open live demo <ArrowUpRight weight="bold" className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
        </a>
        <a
          href={project.githubLink}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white border border-white/20 hover:bg-white/5 transition-colors"
        >
          <GithubLogo size={16} weight="fill" /> View code
        </a>
      </div>
      {project.note && (
        <p className="mt-3 flex items-center gap-1.5 text-xs text-gray-500">
          <Info size={13} className="shrink-0" /> {project.note}
        </p>
      )}
    </div>
  );
}

const Projects = () => {
  const sectionRef = useRef(null);
  const near = useInView(sectionRef, { once: true, margin: '600px 0px' });

  // Warm the cache so switching screens never waits on an image.
  useEffect(() => {
    if (!near) return;
    projects.forEach((p) => p.gallery.forEach((g) => { new Image().src = g.src; }));
  }, [near]);

  return (
    <section id="projects" ref={sectionRef} className="relative bg-navy overflow-hidden py-20 md:py-28">
      <div className="absolute inset-0 hero-grid opacity-40 pointer-events-none" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-5 md:px-12">
        <motion.div
          data-reveal="off"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-14 md:mb-20"
        >
          <div>
            <div className="flex items-center gap-3 text-royal text-xs tracking-[0.22em] font-bold uppercase">
              <span className="h-px w-8 bg-royal" /> Featured work
            </div>
            <h2 className="font-serif font-bold text-white text-4xl md:text-5xl lg:text-[56px] leading-[1.1] mt-3">
              Products I've built <span className="text-slate-500">and shipped</span>
            </h2>
          </div>
          <div className="md:text-right">
            <p className="text-gray-400 text-sm md:text-[15px]">Five products, all live. Open one and click around.</p>
            <a
              href="https://github.com/saad-dev-1"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 mt-2 text-sm text-slate-300 hover:text-white transition-colors"
            >
              <GithubLogo size={16} weight="fill" /> All code on GitHub
              <ArrowUpRight size={12} weight="bold" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </motion.div>

        <div className="space-y-24 md:space-y-32">
          {projects.map((project, i) => (
            <motion.article
              key={project.slug}
              id={`project-${project.slug}`}
              data-reveal="off"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: EASE }}
              className={`grid grid-cols-1 gap-10 lg:gap-14 items-center ${i % 2 ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.22fr)]' : 'lg:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)]'}`}
            >
              <div className={i % 2 ? 'lg:order-2' : ''}>
                <Screens project={project} />
              </div>
              <div className={i % 2 ? 'lg:order-1' : ''}>
                <Story project={project} number={i + 1} />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
