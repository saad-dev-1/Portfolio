import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa6';
import { EnvelopeSimple, ArrowRight } from '@phosphor-icons/react';

/** One clear ask before the contact form: tell me about the project. */
const CallToAction = () => (
  <section className="bg-ice px-5 md:px-12 pt-16 md:pt-24">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="relative max-w-7xl mx-auto overflow-hidden rounded-[2rem] bg-gradient-to-br from-royal via-blue-700 to-navy px-6 py-14 sm:px-12 md:py-20 text-center text-white shadow-2xl shadow-royal/30"
    >
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-white/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-20 w-96 h-96 rounded-full bg-sky-300/20 blur-3xl pointer-events-none" />
      <div className="absolute inset-0 hero-grid opacity-60 pointer-events-none" />

      <div className="relative">
        <span className="inline-block text-xs font-bold uppercase tracking-[0.25em] text-blue-100/80">Have a project in mind?</span>
        <h2 className="mt-4 font-serif text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
          Let's build it <span className="italic text-sky-200">together.</span>
        </h2>
        <p className="mt-5 text-base sm:text-lg text-blue-50/85 max-w-2xl mx-auto">
          A store, a SaaS, a dashboard or an AI feature. Tell me what you need and I'll reply within a day
          with a clear plan, timeline and price.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="https://wa.me/923424960779?text=Hi%20Saad%2C%20I%20have%20a%20project%20in%20mind."
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white text-navy font-semibold px-7 py-4 hover:bg-blue-50 transition-colors shadow-lg"
          >
            <FaWhatsapp size={20} className="text-[#25D366]" /> Chat on WhatsApp
          </a>
          <a
            href="#contact"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/40 hover:bg-white/10 font-semibold px-7 py-4 transition-colors"
          >
            <EnvelopeSimple size={20} /> Send a message
            <ArrowRight weight="bold" className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </motion.div>
  </section>
);

export default CallToAction;
