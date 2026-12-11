import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FaGithub, FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa6';
import { ArrowRight, DownloadSimple } from '@phosphor-icons/react';
import { projects } from '../data/projects';

const socials = [
  { label: 'GitHub', href: 'https://github.com/saad-dev-1', icon: <FaGithub size={18} />, hover: 'hover:text-white' },
  { label: 'WhatsApp', href: 'https://wa.me/923424960779', icon: <FaWhatsapp size={18} />, hover: 'hover:text-[#25D366]' },
  { label: 'Instagram', href: 'https://www.instagram.com/saadahm__x', icon: <FaInstagram size={18} />, hover: 'hover:text-[#E1306C]' },
  { label: 'Facebook', href: 'https://www.facebook.com/share/1EHYdxkVJC/', icon: <FaFacebookF size={16} />, hover: 'hover:text-[#1877F2]' },
];

const stats = [
  { value: `${projects.length}`, label: 'Products shipped' },
  { value: `${projects.filter((p) => p.liveLink).length}`, label: 'Live demos' },
  { value: '100%', label: 'Code on GitHub' },
];

const roles = ['React & Laravel apps', 'Shopify stores', 'AI tools & agents', 'Dashboards & APIs'];

// Cycles through what I build, one phrase every few seconds.
function RotatingRole() {
  const [i, setI] = useState(0);
  const [width, setWidth] = useState('auto');
  const measure = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 2600);
    return () => clearInterval(t);
  }, []);
  useLayoutEffect(() => {
    if (measure.current) setWidth(measure.current.offsetWidth);
  }, [i]);
  return (
    <motion.span
      animate={{ width }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative inline-block overflow-hidden align-bottom text-left text-blue-300 md:text-white font-normal"
    >
      {/* invisible copy of the current phrase sets the height and the target width */}
      <span ref={measure} className="invisible whitespace-nowrap">{roles[i]}</span>
      <AnimatePresence initial={false}>
        <motion.span
          key={roles[i]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0 top-0 whitespace-nowrap"
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}

// Each line of the hero rises into place, one after another.
const rise = (i) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] },
});

function AvailableBadge({ className = '' }) {
  return (
    <div className={`flex items-center gap-2.5 bg-[#0A1128]/85 backdrop-blur-xl border border-green-500/40 rounded-full px-4 py-2 shadow-[0_0_30px_rgba(34,197,94,0.2)] whitespace-nowrap ${className}`}>
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
      </span>
      <span className="text-white text-[11px] font-bold tracking-widest uppercase">Available for work</span>
    </div>
  );
}

function Buttons({ compact = false }) {
  const size = compact ? 'px-5 py-3 text-sm' : 'px-7 py-3.5 text-[15px]';
  return (
    <>
      <a href="#projects" className={`group inline-flex items-center justify-center gap-2 ${size} rounded-full bg-royal hover:bg-blue-500 text-white font-semibold shadow-[0_10px_30px_rgba(37,99,235,0.4)] transition-all`}>
        See my work <ArrowRight weight="bold" className="group-hover:translate-x-1 transition-transform" />
      </a>
      <a href="/Saad_Ahmad_CV.pdf" download className={`inline-flex items-center justify-center gap-2 ${size} rounded-full border border-white/20 bg-white/[0.04] backdrop-blur-md hover:border-royal hover:text-white text-gray-200 font-semibold transition-all`}>
        Download CV <DownloadSimple weight="bold" />
      </a>
    </>
  );
}

const Hero = () => {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 100, damping: 20 };
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), spring);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), spring);
  const shiftX = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), spring);
  const shiftY = useSpring(useTransform(my, [-0.5, 0.5], [-10, 10]), spring);
  // Soft spotlight that follows the cursor across the hero
  const px = useMotionValue(-1000);
  const py = useMotionValue(-1000);
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${px}px ${py}px, rgba(37,99,235,0.16), transparent 70%)`;

  const onMove = (e) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
    px.set(e.clientX - r.left);
    py.set(e.clientY - r.top);
  };

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => { mx.set(0); my.set(0); px.set(-1000); py.set(-1000); }}
      className="relative overflow-hidden min-h-[100svh] flex flex-col"
    >
      {/* ===== Mobile: the photo fills the screen, words sit on the lower half ===== */}
      <div className="md:hidden absolute inset-0" aria-hidden>
        <motion.img
          src="/saad-ahmad.webp"
          alt=""
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="w-full h-[78%] object-cover object-[50%_18%] [@media(max-height:700px)]:h-[70%] [@media(max-height:700px)]:object-[50%_8%] [mask-image:linear-gradient(to_bottom,#000_55%,transparent_100%)]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1128]/50 via-transparent to-transparent h-40" />
        <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#0A1128] via-[#0A1128]/95 via-50% to-transparent" />
      </div>

      {/* ===== Desktop light and grid ===== */}
      <div className="hidden md:block absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/4 -left-40 w-[560px] h-[560px] bg-royal/25 rounded-full blur-[150px]" />
        <div className="absolute -bottom-40 right-0 w-[480px] h-[480px] bg-blue-500/10 rounded-full blur-[130px]" />
        <div className="absolute inset-0 hero-grid [mask-image:radial-gradient(ellipse_75%_70%_at_50%_45%,#000_40%,transparent_100%)]" />
        <motion.div className="absolute inset-0" style={{ background: spotlight }} />
      </div>

      <div className="relative z-10 flex-1 flex items-end md:items-center max-w-7xl mx-auto w-full px-5 md:px-10 lg:px-12 pt-24 pb-10 md:pt-24 md:pb-12">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-6 xl:gap-10 items-center">
          {/* Words */}
          <div className="text-center md:text-left flex flex-col items-center md:items-start">
            <motion.div {...rise(0)} className="md:hidden mb-4">
              <AvailableBadge />
            </motion.div>

            <motion.div {...rise(0)} className="hidden md:flex items-center gap-4 mb-4 [@media(min-height:760px)]:mb-6">
              <span className="h-px w-12 bg-royal" />
              <span className="text-royal text-sm tracking-[0.25em] uppercase font-bold">Hello, I'm</span>
            </motion.div>

            <motion.h1
              {...rise(1)}
              className="font-serif font-bold text-white leading-[1.02] tracking-tight whitespace-nowrap text-[3.4rem] sm:text-6xl md:text-[4.2rem] lg:text-[5.2rem] xl:text-[6rem] [@media(min-width:1024px)_and_(max-height:720px)]:text-[4.6rem] drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)]"
            >
              Saad{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-royal via-blue-300 to-royal bg-[length:200%_auto] animate-gradient">
                Ahmad
              </span>
            </motion.h1>

            <motion.p {...rise(2)} className="mt-3 md:mt-4 text-[15px] sm:text-lg whitespace-nowrap lg:text-2xl text-gray-200 font-light tracking-wide">
              Full-Stack Developer <span className="text-royal mx-2">|</span> <RotatingRole />
            </motion.p>

            <motion.p {...rise(3)} className="mt-4 md:mt-5 [@media(max-width:767px)_and_(max-height:700px)]:hidden text-sm sm:text-base lg:text-[17px] text-gray-400 leading-relaxed max-w-md lg:max-w-xl">
              I build web apps, online stores and AI tools that businesses actually use, from the first screen to the
              server. Every project below is live: open it, click around, read the code.
            </motion.p>

            <motion.div {...rise(4)} className="mt-7 [@media(min-height:760px)]:mt-9 grid grid-cols-2 md:flex gap-3 w-full md:w-auto">
              <Buttons compact />
            </motion.div>

            <motion.div
              {...rise(5)}
              className="mt-8 [@media(min-height:760px)]:mt-10 pt-6 border-t border-white/10 w-full flex flex-col lg:flex-row items-center md:items-start lg:items-center justify-between gap-5"
            >
              <dl className="flex gap-8 lg:gap-10">
                {stats.map((s) => (
                  <div key={s.label} className="text-center md:text-left">
                    <dd className="font-serif text-2xl lg:text-3xl font-bold text-white">{s.value}</dd>
                    <dt className="text-[11px] lg:text-xs uppercase tracking-wider text-gray-500 mt-1">{s.label}</dt>
                  </div>
                ))}
              </dl>
              <div className="flex items-center gap-5">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className={`text-gray-400 ${s.hover} hover:-translate-y-0.5 transition-all`}>
                    {s.icon}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Portrait (tablet and up): tilts with the mouse, floats, shines on hover */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:flex justify-center"
            style={{ perspective: 1200 }}
          >
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
              <motion.div
                style={{ rotateX, rotateY, x: shiftX, y: shiftY, transformStyle: 'preserve-3d' }}
                whileHover={{ scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="relative group aspect-[4/5] w-[290px] lg:w-[380px] xl:w-[420px] [@media(min-width:1024px)_and_(max-height:720px)]:w-[340px] [@media(min-width:1024px)_and_(max-height:620px)]:w-[300px]"
              >
                {/* Ambient glow */}
                <div className="absolute -inset-8 bg-gradient-to-tr from-royal/45 via-blue-600/20 to-cyan-400/25 rounded-[4rem] blur-[50px] opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 -z-10" />

                {/* Metallic frame with a light that runs around its edge */}
                <div className="relative w-full h-full rounded-[2.5rem] p-[4px] overflow-hidden bg-gradient-to-br from-white/50 via-white/10 to-royal/40 shadow-[0_25px_60px_rgba(0,0,0,0.7)]">
                  <div className="hero-orbit absolute left-1/2 top-1/2 w-[200%] aspect-square -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_0deg,transparent_250deg,rgba(96,165,250,0.9)_310deg,#fff_340deg,transparent_360deg)]" aria-hidden />
                  <div className="relative w-full h-full rounded-[2.2rem] overflow-hidden bg-[#0d1530]">
                    <picture>
                      <source srcSet="/saad-ahmad.webp" type="image/webp" />
                      <img
                        src="/saad-ahmad.jpg"
                        alt="Saad Ahmad, full-stack developer"
                        width="900"
                        height="1125"
                        fetchpriority="high"
                        className="w-full h-full object-cover object-[50%_22%] group-hover:scale-105 transition-transform duration-700"
                      />
                    </picture>
                    {/* Tech grid */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
                    {/* Glass shine: sweeps once on load, again on hover */}
                    <div className="hero-shine absolute top-0 left-[-100%] w-[60%] h-full bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-25deg] group-hover:left-[200%] transition-all duration-1000 ease-in-out pointer-events-none" />
                    {/* Blue tint and vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128]/60 via-transparent to-royal/10 pointer-events-none" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(10,17,40,0.75)_100%)] pointer-events-none" />
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.6 }}
                  className="absolute -bottom-5 left-1/2 -translate-x-1/2 z-20"
                  style={{ transform: 'translateZ(50px)' }}
                >
                  <AvailableBadge />
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="hidden lg:flex [@media(max-height:720px)]:!hidden absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-gray-500 hover:text-white transition-colors text-[10px] uppercase tracking-[0.3em]"
      >
        Scroll
        <span className="w-px h-8 bg-gradient-to-b from-royal to-transparent animate-pulse" />
      </motion.a>
    </section>
  );
};

export default Hero;
