import { motion } from 'framer-motion';
import { MagnifyingGlass, PencilRuler, Code, Rocket, Link as LinkIcon, GithubLogo, DeviceMobile, Handshake } from '@phosphor-icons/react';

const steps = [
  {
    icon: <MagnifyingGlass size={22} weight="duotone" />,
    title: 'Discovery',
    desc: "We talk about your idea, who it's for and what it really needs. You get a clear plan, scope and price before any code.",
  },
  {
    icon: <PencilRuler size={22} weight="duotone" />,
    title: 'Design',
    desc: 'I lay out the screens so they look good and are easy to use, on a phone first and then on a laptop.',
  },
  {
    icon: <Code size={22} weight="duotone" />,
    title: 'Build',
    desc: 'React or Next.js on the front, Laravel or Python behind it. You follow progress on a live link while I build.',
  },
  {
    icon: <Rocket size={22} weight="duotone" />,
    title: 'Launch',
    desc: 'Tested on real phones and laptops, deployed with its database, and handed over with everything you need.',
  },
];

const promises = [
  { icon: <LinkIcon size={18} weight="bold" />, text: 'A live link to follow the work' },
  { icon: <GithubLogo size={18} weight="bold" />, text: 'Clean code that you own' },
  { icon: <DeviceMobile size={18} weight="bold" />, text: 'Works on every screen size' },
  { icon: <Handshake size={18} weight="bold" />, text: 'Help after launch' },
];

const Process = () => (
  <section className="py-20 md:py-28 bg-navy relative overflow-hidden">
    <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-royal/10 blur-[140px] rounded-full pointer-events-none" />

    <div className="max-w-7xl mx-auto px-5 md:px-12 relative z-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
        <div>
          <div className="flex items-center space-x-3 md:space-x-4 mb-3 md:mb-4">
            <div className="h-[1px] w-8 md:w-12 bg-royal" />
            <span className="text-royal font-sans text-xs md:text-sm tracking-widest uppercase font-semibold">How I Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white">
            From idea to <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-royal to-blue-300">live product</span>
          </h2>
        </div>
        <p className="text-gray-400 max-w-sm md:text-right">Four simple steps. You always know what is happening and what comes next.</p>
      </div>

      <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
        {/* the line that joins the steps on wide screens */}
        <div className="hidden lg:block absolute top-[54px] left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-royal/50 to-transparent" aria-hidden />

        {steps.map((step, i) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.6 }}
            className="group relative rounded-3xl border border-white/10 bg-[linear-gradient(to_bottom,#131c3a,#0c1431)] p-6 md:p-7 hover:border-royal/50 transition-colors duration-300"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="relative w-[52px] h-[52px] rounded-2xl bg-[#0d1530] border border-royal/30 flex items-center justify-center text-blue-300 shadow-[0_0_30px_rgba(37,99,235,0.25)] group-hover:bg-royal group-hover:text-white transition-colors duration-300">
                {step.icon}
              </div>
              <span className="font-serif text-5xl font-bold text-white/[0.07] group-hover:text-royal/30 transition-colors duration-300 leading-none">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="text-xl font-serif font-bold text-white mb-2">{step.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {promises.map((p) => (
          <div key={p.text} className="flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-3.5 text-sm text-gray-300">
            <span className="shrink-0 w-8 h-8 rounded-lg bg-royal/15 text-blue-300 flex items-center justify-center">{p.icon}</span>
            {p.text}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Process;
