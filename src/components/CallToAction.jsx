import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa6';
import { ArrowDown } from '@phosphor-icons/react';

/** A quick way to talk before the contact form: WhatsApp, or scroll to the form. */
const CallToAction = () => (
  <section className="relative z-20 bg-[#F8FAFC] pt-16 md:pt-20">
    <div className="max-w-7xl mx-auto px-5 md:px-12">
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-r from-royal via-blue-700 to-navy text-white shadow-[0_16px_40px_rgba(37,99,235,0.28)] px-6 py-6 sm:px-8 md:px-10 md:py-7 flex flex-col md:flex-row md:items-center justify-between gap-6"
    >
      <div className="absolute inset-0 hero-grid opacity-50 pointer-events-none" />
      <div className="absolute -top-20 -left-16 w-64 h-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
      <div className="relative flex items-center gap-4 md:gap-5">
        <div className="relative shrink-0">
          <img src="/saad-ahmad-square.webp" alt="Saad Ahmad" width="56" height="56" loading="lazy" className="w-12 h-12 md:w-14 md:h-14 rounded-2xl object-cover ring-4 ring-white/20" />
          <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-blue-700" />
        </div>
        <div>
          <p className="font-serif text-xl md:text-2xl font-bold text-white">Have a project in mind?</p>
          <p className="mt-1 text-sm text-blue-100/80">Rather talk it through first? Message me on WhatsApp. I reply within a day.</p>
        </div>
      </div>
      <div className="relative flex flex-col sm:flex-row gap-3 shrink-0">
        <a
          href="https://wa.me/923424960779?text=Hi%20Saad%2C%20I%20have%20a%20project%20in%20mind."
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-blue-50 text-navy text-sm font-semibold px-6 py-3 shadow-lg transition-colors"
        >
          <FaWhatsapp size={18} className="text-[#25D366]" /> Chat on WhatsApp
        </a>
        <a
          href="#contact"
          className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/40 hover:bg-white/10 text-white text-sm font-semibold px-6 py-3 transition-colors"
        >
          Use the form <ArrowDown weight="bold" className="group-hover:translate-y-0.5 transition-transform" />
        </a>
      </div>
    </motion.div>
    </div>
  </section>
);

export default CallToAction;
