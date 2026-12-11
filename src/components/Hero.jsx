import { motion } from 'framer-motion';
import { FaGithub, FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa6';
import { ArrowRight, DownloadSimple, Sparkle } from '@phosphor-icons/react';
import { projects } from '../data/projects';

const socials = [
  { label: 'GitHub', href: 'https://github.com/saad-dev-1', icon: <FaGithub size={18} />, hover: 'hover:text-white' },
  { label: 'WhatsApp', href: 'https://wa.me/923424960779', icon: <FaWhatsapp size={18} />, hover: 'hover:text-[#25D366]' },
  { label: 'Instagram', href: 'https://www.instagram.com/saadahm__x', icon: <FaInstagram size={18} />, hover: 'hover:text-[#E1306C]' },
  { label: 'Facebook', href: 'https://www.facebook.com/share/1EHYdxkVJC/', icon: <FaFacebookF size={16} />, hover: 'hover:text-[#1877F2]' },
];

const proof = [
  { value: `${projects.length}`, label: 'Products shipped' },
  { value: `${projects.filter((p) => p.liveLink).length}`, label: 'Live demos to try' },
  { value: 'A–Z', label: 'Design to deployment' },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
});

const Hero = () => (
  <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24 lg:min-h-[100svh] flex items-center">
    {/* Light and texture */}
    <div className="absolute inset-0 pointer-events-none" aria-hidden>
      <div className="absolute -top-40 left-[-10%] w-[620px] h-[620px] bg-royal/20 rounded-full blur-[160px]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[560px] h-[560px] bg-amber-300/[0.07] rounded-full blur-[150px]" />
      <div className="absolute inset-0 hero-grid" />
    </div>

    <div className="max-w-7xl mx-auto px-5 md:px-12 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-16 items-center">
      {/* Copy */}
      <div className="lg:col-span-7 order-2 lg:order-1 text-center lg:text-left flex flex-col items-center lg:items-start">
        <motion.a
          {...fadeUp(0)}
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.07] px-4 py-1.5 text-xs sm:text-sm text-emerald-300 hover:bg-emerald-400/[0.12] transition-colors mb-7"
        >
          <span className="relative flex w-2 h-2">
            <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
            <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400" />
          </span>
          Available for new projects
        </motion.a>

        <motion.h1 {...fadeUp(0.1)} className="font-serif font-bold leading-[1.02] tracking-tight text-[3.25rem] sm:text-7xl xl:text-[5.5rem] text-white">
          Saad{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-200 to-royal bg-[length:200%_auto] animate-gradient">
            Ahmad
          </span>
        </motion.h1>

        <motion.p {...fadeUp(0.2)} className="mt-4 text-lg sm:text-xl text-gray-200 font-medium">
          Full-stack developer<span className="hidden sm:inline text-royal mx-2">•</span><span className="block sm:inline text-gray-400 sm:text-gray-200">React, Laravel & AI</span>
        </motion.p>

        <motion.p {...fadeUp(0.3)} className="mt-5 text-base sm:text-lg text-gray-400 leading-relaxed max-w-xl">
          I build web apps, online stores and AI tools that businesses actually use, from the first
          screen to the server they run on. Everything below is live: open it, click around, read the code.
        </motion.p>

        <motion.div {...fadeUp(0.4)} className="mt-9 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <a
            href="#projects"
            className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-royal hover:bg-blue-500 text-white font-semibold shadow-[0_10px_30px_rgba(37,99,235,0.35)] transition-all"
          >
            See my work
            <ArrowRight weight="bold" className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="/Saad_Ahmad_CV.pdf"
            download
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-white/15 hover:border-white/40 hover:bg-white/5 text-white font-semibold transition-all"
          >
            Download CV
            <DownloadSimple weight="bold" />
          </a>
        </motion.div>

        <motion.dl {...fadeUp(0.5)} className="mt-10 grid grid-cols-3 gap-4 sm:gap-8 w-full max-w-lg">
          {proof.map((item) => (
            <div key={item.label} className="text-center lg:text-left">
              <dt className="sr-only">{item.label}</dt>
              <dd className="font-serif text-3xl sm:text-4xl font-bold text-white">{item.value}</dd>
              <dd className="mt-1 text-xs sm:text-sm text-gray-500 leading-snug">{item.label}</dd>
            </div>
          ))}
        </motion.dl>

        <motion.div {...fadeUp(0.6)} className="mt-10 flex items-center gap-5">
          <span className="text-xs uppercase tracking-[0.2em] text-gray-500">Find me</span>
          <span className="h-px w-8 bg-white/15" />
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className={`text-gray-400 ${s.hover} hover:-translate-y-0.5 transition-all`}>
              {s.icon}
            </a>
          ))}
        </motion.div>
      </div>

      {/* Portrait */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end"
      >
        <div className="relative w-[78%] lg:w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[440px] xl:max-w-[470px]">
          <div className="absolute -inset-6 bg-gradient-to-br from-royal/40 via-blue-400/10 to-amber-200/20 blur-3xl rounded-[3rem]" aria-hidden />
          <div className="relative rounded-[2rem] p-[1.5px] bg-gradient-to-br from-white/40 via-white/10 to-royal/40 shadow-2xl shadow-black/50">
            <picture>
              <source srcSet="/saad-ahmad.webp" type="image/webp" />
              <img
                src="/saad-ahmad.jpg"
                alt="Saad Ahmad, full-stack developer"
                width="900"
                height="1125"
                fetchpriority="high"
                className="block w-full aspect-[4/5] object-cover object-[50%_20%] rounded-[calc(2rem-1.5px)]"
              />
            </picture>
          </div>

          {/* Floating cards */}
          <motion.a
            href="#projects"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="hero-float absolute -left-6 sm:-left-12 top-[12%] hidden sm:flex items-center gap-3 rounded-2xl bg-[#0d1530]/90 backdrop-blur-md border border-white/10 pl-3 pr-4 py-2.5 shadow-xl"
          >
            <span className="w-9 h-9 rounded-xl bg-royal/20 text-blue-300 flex items-center justify-center">
              <Sparkle size={18} weight="fill" />
            </span>
            <span className="leading-tight text-left">
              <span className="block text-[10px] uppercase tracking-wider text-gray-400">Latest build</span>
              <span className="block text-sm font-semibold text-white">Verbena · AI SaaS</span>
            </span>
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="absolute -right-3 sm:-right-8 bottom-[10%] rounded-2xl bg-white text-navy px-4 py-3 shadow-2xl"
          >
            <div className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Stack</div>
            <div className="text-sm font-bold">React · Laravel · AI</div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Hero;
