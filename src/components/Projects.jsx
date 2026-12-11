import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, GithubLogo, Info, Warning, Lightning, Check } from '@phosphor-icons/react';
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

const ROTATE_MS = 4500;
const EASE = [0.22, 1, 0.36, 1];
const domain = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');
const pad = (n) => String(n).padStart(2, '0');

/** The accent mixed toward white, for small text that must stay readable on navy. */
function tint(hex, amount = 0.45) {
  const n = parseInt(hex.slice(1), 16);
  const mix = (c) => Math.round(c + (255 - c) * amount);
  return `rgb(${mix(n >> 16)}, ${mix((n >> 8) & 255)}, ${mix(n & 255)})`;
}

/** Left rail on large screens, a row of swipeable tabs on phones. */
function ProjectTabs({ index, onSelect }) {
  const refs = useRef([]);
  const onKeyDown = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (index + step + projects.length) % projects.length;
    onSelect(next);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label="Projects"
      onKeyDown={onKeyDown}
      className="flex lg:flex-col gap-2 lg:gap-0.5 overflow-x-auto lg:overflow-visible -mx-5 px-5 lg:mx-0 lg:px-0 pb-1 lg:pb-0 snap-x lg:flex-1 lg:min-h-0 tall:flex-none [scrollbar-width:none]"
    >
      {projects.map((p, i) => {
        const on = i === index;
        return (
          <button
            key={p.slug}
            ref={(el) => (refs.current[i] = el)}
            type="button"
            role="tab"
            id={`tab-${p.slug}`}
            aria-selected={on}
            aria-controls="project-panel"
            tabIndex={on ? 0 : -1}
            onClick={() => onSelect(i)}
            style={on ? { background: `linear-gradient(90deg, ${p.accent}24, rgba(255,255,255,0.03))`, borderColor: `${p.accent}59` } : undefined}
            className={`relative snap-start shrink-0 text-left rounded-xl border transition-colors duration-300 px-4 py-2.5 lg:py-0 lg:pl-4 lg:pr-10 lg:flex-1 lg:max-h-16 tall:flex-none tall:h-[74px] tall:max-h-none flex flex-col justify-center ${
              on ? 'text-white' : 'border-white/[0.07] lg:border-transparent text-slate-500 hover:text-slate-300 hover:bg-white/[0.03]'
            }`}
          >
            {on && (
              <motion.span
                layoutId="rail-mark"
                className="absolute bottom-0 left-4 right-4 h-0.5 lg:left-[-1px] lg:right-auto lg:top-3 lg:bottom-3 lg:h-auto lg:w-[3px] rounded-full"
                style={{ background: p.accent, boxShadow: `0 0 12px ${p.accent}` }}
                transition={{ duration: 0.4, ease: EASE }}
              />
            )}
            <span className="hidden lg:block text-[9.5px] tall:text-[10.5px] uppercase tracking-[0.16em] font-bold" style={on ? { color: tint(p.accent) } : undefined}>
              {p.kind}
            </span>
            <span className="font-serif font-bold text-base lg:text-xl tall:text-[23px] leading-tight whitespace-nowrap">{p.title}</span>
            <span className="hidden lg:block absolute right-3.5 top-1/2 -translate-y-1/2 font-mono text-[11px]" style={{ color: on ? tint(p.accent) : '#2b3650' }}>
              {pad(i + 1)}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** The selected project: its screens on the left, the story on the right. */
function Showcase({ project, number, eager }) {
  const { gallery, accent } = project;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-15% 0px' });
  const still = useReducedMotion();
  const running = inView && !paused && !still;
  const light = tint(accent);

  useEffect(() => {
    if (!running) return undefined;
    const id = setTimeout(() => setActive((i) => (i + 1) % gallery.length), ROTATE_MS);
    return () => clearTimeout(id);
  }, [running, active, gallery.length]);

  const shot = gallery[active];

  return (
    <div
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative h-full grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_330px] tall:grid-cols-[minmax(0,1fr)_350px] gap-5 lg:gap-[22px] tall:gap-7"
    >
      {/* Screens */}
      <div className="flex flex-col gap-2.5 min-h-0 tall:self-center">
        <div className="lg:flex-1 lg:min-h-0 tall:flex-none flex flex-col rounded-xl overflow-hidden border border-white/15 bg-[#0d1530] shadow-[0_30px_60px_-25px_rgba(0,0,0,0.9)]">
          <div className="shrink-0 flex items-center gap-1.5 h-7 px-3 bg-[#111a38] border-b border-white/5">
            <span className="w-2 h-2 rounded-full bg-[#FF5F57]" />
            <span className="w-2 h-2 rounded-full bg-[#FEBC2E]" />
            <span className="w-2 h-2 rounded-full bg-[#28C840]" />
            <span className="mx-auto min-w-0 max-w-[60%] truncate text-[10px] text-gray-400 bg-white/5 rounded-md px-3 py-0.5">{domain(project.liveLink)}</span>
            <span className="flex items-center gap-1 rounded-full bg-green-500/10 border border-green-500/30 px-2 py-px text-[8px] font-bold uppercase tracking-widest text-green-300">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" /> Live
            </span>
          </div>
          <div className="relative aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-0 tall:flex-none tall:aspect-[16/10] overflow-hidden bg-[#0d1530]">
            <AnimatePresence initial={false}>
              <motion.img
                key={shot.src}
                src={shot.src}
                alt={`${project.title}: ${shot.label}`}
                width="1600"
                height="1000"
                loading={eager ? 'eager' : 'lazy'}
                initial={still ? { opacity: 0 } : { opacity: 0, scale: 1.025 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: still ? 0.2 : 0.7, ease: EASE }}
                className="absolute inset-0 w-full h-full object-cover object-left-top"
              />
            </AnimatePresence>
          </div>
        </div>

        <div className="shrink-0 grid grid-cols-4 gap-2">
          {gallery.map((g, i) => {
            const on = i === active;
            return (
              <button
                key={g.src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show ${g.label}`}
                aria-pressed={on}
                className={`relative overflow-hidden rounded-lg border-[1.5px] bg-[#0d1530] text-left transition-colors ${on ? '' : 'border-white/10 hover:border-white/25'}`}
                style={on ? { borderColor: accent } : undefined}
              >
                <img
                  src={g.src}
                  alt=""
                  width="1600"
                  height="1000"
                  loading={eager ? 'eager' : 'lazy'}
                  className={`block w-full h-11 sm:h-[52px] tall:h-[72px] object-cover object-left-top transition-opacity ${on ? 'opacity-100' : 'opacity-50'}`}
                />
                <span className={`hidden sm:block truncate px-2 pt-1 pb-1.5 text-[10.5px] font-semibold ${on ? 'text-white' : 'text-slate-400'}`}>{g.label}</span>
                {on && (
                  <motion.span
                    key={`${active}-${running}`}
                    className="absolute left-0 bottom-0 h-0.5"
                    style={{ background: accent }}
                    initial={{ width: running ? '0%' : '100%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: running ? ROTATE_MS / 1000 : 0, ease: 'linear' }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Story */}
      <div className="relative flex flex-col min-h-0 lg:pt-1 tall:pt-0 tall:self-center">
        <div className="text-[10px] tall:text-[11px] uppercase tracking-[0.18em] font-bold" style={{ color: light }}>
          {pad(number)} · {project.category}
        </div>
        <h3 className="font-serif font-bold text-white text-[30px] sm:text-4xl lg:text-[30px] tall:text-[38px] leading-none mt-2 mb-2">{project.title}</h3>
        <p className="text-[13.5px] tall:text-[15px] text-gray-300 leading-relaxed">{project.tagline}</p>

        <div className="mt-3 lg:mt-2.5 tall:mt-4 rounded-xl border border-rose-400/20 bg-rose-500/[0.06] px-3 py-2.5 lg:py-2 tall:py-3">
          <div className="flex items-center gap-1.5 text-[9.5px] tall:text-[10.5px] uppercase tracking-[0.14em] font-bold text-rose-300 mb-1">
            <Warning size={11} weight="fill" /> The problem
          </div>
          <p className="text-[12px] tall:text-[13px] text-gray-300 leading-snug">{project.problem}</p>
        </div>

        <div className="mt-3 lg:mt-2.5 tall:mt-4 flex items-center gap-1.5 text-[9.5px] tall:text-[10.5px] uppercase tracking-[0.14em] font-bold text-blue-300">
          <Lightning size={11} weight="fill" /> What I built
        </div>
        <ul className="mt-1.5 space-y-1.5">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-2 text-[12.5px] tall:text-[13.5px] text-gray-300 leading-snug">
              <span className="mt-px shrink-0 w-[15px] h-[15px] rounded-full grid place-items-center" style={{ background: accent }}>
                <Check size={9} weight="bold" className="text-[#06101f]" />
              </span>
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-3 lg:mt-2.5 tall:mt-4 flex flex-wrap gap-1">
          {project.stack.map((tech) => (
            <span key={tech} className="inline-flex items-center gap-1 text-[10.5px] tall:text-[11.5px] text-gray-300 bg-white/[0.04] border border-white/10 rounded-full px-2 py-[3px]">
              {techIcons[tech] || <FaCode className="text-gray-400" />}
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 lg:mt-auto tall:mt-5 pt-2.5 tall:pt-0 flex gap-2">
          <a
            href={project.liveLink}
            target="_blank"
            rel="noreferrer"
            className="group/btn flex-1 inline-flex items-center justify-center gap-1.5 bg-royal hover:bg-blue-500 text-white text-[13px] font-semibold py-2.5 rounded-full transition-all shadow-lg shadow-royal/30 hover:shadow-royal/50"
          >
            Open live demo <ArrowUpRight weight="bold" className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
          </a>
          <a
            href={project.githubLink}
            target="_blank"
            rel="noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 border border-white/20 hover:border-white/40 hover:bg-white/5 text-white text-[13px] font-semibold py-2.5 rounded-full transition-colors"
          >
            <GithubLogo size={16} weight="fill" /> View code
          </a>
        </div>
        {project.note && (
          <p className="mt-1.5 flex items-center gap-1.5 text-[10.5px] tall:text-[11.5px] text-gray-500 leading-snug" title={project.note}>
            <Info size={12} className="shrink-0" /> <span className="lg:truncate">{project.note}</span>
          </p>
        )}
      </div>
    </div>
  );
}

const Projects = () => {
  const [index, setIndex] = useState(0);
  const project = projects[index];
  const still = useReducedMotion();
  const sectionRef = useRef(null);
  const near = useInView(sectionRef, { once: true, margin: '600px 0px' });

  // Warm the cache so switching projects never waits on an image.
  useEffect(() => {
    if (!near) return;
    projects.forEach((p) => p.gallery.forEach((g) => { new Image().src = g.src; }));
  }, [near]);

  const select = useCallback((i) => setIndex(i), []);

  return (
    <section id="projects" ref={sectionRef} className="relative bg-navy overflow-hidden py-16 md:py-20 lg:py-0 lg:-scroll-mt-7">
      {/* Light in the project's colour */}
      <div className="absolute -right-40 top-10 w-[700px] h-[500px] rounded-full blur-[150px] pointer-events-none transition-colors duration-700" style={{ background: `${project.accent}1f` }} aria-hidden />
      <div className="absolute -left-40 bottom-0 w-[500px] h-[400px] rounded-full blur-[150px] bg-royal/10 pointer-events-none" aria-hidden />

      <motion.div
        data-reveal="off"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="relative max-w-[1440px] mx-auto px-5 md:px-12 lg:h-[calc(100svh-72px)] lg:min-h-[560px] lg:py-5 tall:h-auto tall:min-h-[calc(100svh-72px)] tall:py-10 lg:grid lg:grid-cols-[236px_minmax(0,1fr)] tall:grid-cols-[270px_minmax(0,1fr)] lg:gap-[26px] tall:gap-9 tall:items-center"
      >
        {/* Rail */}
        <div className="flex flex-col lg:h-full tall:h-auto lg:min-h-0 mb-6 lg:mb-0">
          <div className="flex items-center gap-2.5 text-royal text-[11px] tracking-[0.22em] font-bold uppercase">
            <span className="h-px w-7 bg-royal" /> Featured work
          </div>
          <h2 className="font-serif font-bold text-white text-3xl sm:text-4xl lg:text-[27px] tall:text-[34px] leading-[1.12] mt-2 mb-5 lg:mb-3.5 tall:mb-6">
            Products I've built <span className="text-slate-500">and shipped</span>
          </h2>

          <ProjectTabs index={index} onSelect={select} />

          <div className="hidden lg:block mt-3 h-0.5 rounded-full bg-white/[0.08] overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              initial={false}
              animate={{ width: `${((index + 1) / projects.length) * 100}%`, backgroundColor: project.accent }}
              transition={{ duration: 0.5, ease: EASE }}
            />
          </div>
          <a
            href="https://github.com/saad-dev-1"
            target="_blank"
            rel="noreferrer"
            className="hidden lg:inline-flex items-center gap-1.5 mt-3 text-[12.5px] text-slate-400 hover:text-white transition-colors group w-fit"
          >
            <GithubLogo size={15} weight="fill" /> All code on GitHub
            <ArrowUpRight size={12} weight="bold" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Stage */}
        <div
          id="project-panel"
          role="tabpanel"
          aria-labelledby={`tab-${project.slug}`}
          className="relative lg:h-full tall:h-auto lg:min-h-0 tall:min-h-[624px] tall:flex tall:flex-col rounded-[1.4rem] lg:rounded-[26px] border border-white/10 p-3 sm:p-[18px] tall:p-6 overflow-hidden"
          style={{ background: `radial-gradient(70% 90% at 0% 0%, ${project.accent}30, transparent 60%), radial-gradient(60% 80% at 100% 100%, rgba(37,99,235,0.12), transparent 60%), rgba(12,20,46,0.85)` }}
        >
          <span className="absolute right-5 -bottom-9 font-serif font-bold text-[160px] leading-none text-white/[0.03] select-none pointer-events-none" aria-hidden>
            {pad(index + 1)}
          </span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={project.slug}
              className="relative h-full tall:h-auto tall:flex-1"
              initial={still ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={still ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <Showcase project={project} number={index + 1} eager={index === 0} />
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
