import { motion } from 'framer-motion';
import { Briefcase, FolderOpen, CheckCircle, ArrowRight } from '@phosphor-icons/react';

const About = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-[#F8FAFC] text-[#0f172a] relative overflow-hidden">
      
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-royal/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-5 md:px-12 relative z-10">
        
        {/* Heading */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-12 md:mb-20 text-center flex flex-col items-center">
          <div className="flex items-center space-x-3 md:space-x-4 mb-3 md:mb-4">
            <div className="h-[2px] w-6 md:w-8 bg-royal"></div>
            <span className="text-royal font-sans text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold">About Me</span>
            <div className="h-[2px] w-6 md:w-8 bg-royal"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#0A1128] max-w-3xl leading-tight">
            Building digital products with <span className="italic text-royal">passion.</span>
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 xl:gap-8">
          
                    {/* Box 1: Main Bio (Large) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            // items-start aur text-left add kiya hai taake sab kuch left se shuru ho
            className="lg:col-span-2 bg-white rounded-[1.5rem] md:rounded-[2rem] p-6 sm:p-8 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col items-start text-left relative overflow-hidden group hover:shadow-[0_15px_40px_rgba(37,99,235,0.06)] hover:border-royal/20 transition-all duration-500"
          >
            
            <div className="relative z-10 w-full">
              {/* Who: photo, name, place */}
              <div className="flex items-center gap-4 mb-5 md:mb-6">
                <img src="/saad-ahmad-square.webp" alt="Saad Ahmad" width="64" height="64" loading="lazy" className="w-14 h-14 md:w-16 md:h-16 rounded-2xl object-cover ring-4 ring-royal/10" />
                <div>
                  <div className="font-serif text-xl md:text-2xl font-bold text-[#0A1128]">Saad Ahmad</div>
                  <div className="text-xs md:text-sm text-gray-500">Jauharabad, Pakistan · Works remotely</div>
                </div>
              </div>

              {/* Tags / Chips */}
              <div className="flex flex-wrap gap-2 mb-4 md:mb-6">
                <span className="flex items-center px-3 py-1 md:px-3.5 md:py-1.5 bg-royal/5 text-royal text-[10px] md:text-[11px] font-bold rounded-full border border-royal/10 tracking-widest uppercase">
                  Full-Stack Developer
                </span>
                <span className="flex items-center px-3 py-1 md:px-3.5 md:py-1.5 bg-gray-50 text-gray-600 text-[10px] md:text-[11px] font-bold rounded-full border border-gray-200 tracking-widest uppercase">
                  BSCS · 6th semester
                </span>
                <span className="flex items-center px-3 py-1 md:px-3.5 md:py-1.5 bg-emerald-50 text-emerald-700 text-[10px] md:text-[11px] font-bold rounded-full border border-emerald-200 tracking-widest uppercase">
                  Open to work
                </span>
              </div>

              {/* Bio Text: Left aligned, perfect line-height for both mobile & desktop */}
              <div className="font-sans text-[13px] sm:text-[14px] md:text-[15px] text-gray-600 leading-[1.8] md:leading-[1.85] max-w-2xl text-left">
                <p>
                  I'm in my 6th semester of Computer Science at the <strong className="font-semibold text-gray-900">University of Sargodha</strong>, but most of what I know comes from building real things, breaking them, and building them again. I work across the whole stack with <strong className="font-semibold text-gray-900">React</strong>, <strong className="font-semibold text-gray-900">Next.js</strong> and <strong className="font-semibold text-gray-900">Laravel</strong>, so the screens look clean and the backend holds up. This year I shipped an AI content studio, an AI agent that calls customers to confirm orders, a full online store and a client portal, all live on the web.
                </p>
              </div>
            </div>
            
            {/* Divider and CTA Button (Aligned Left) */}
            <div className="mt-6 md:mt-8 pt-5 md:pt-6 border-t border-gray-100 w-full flex justify-start relative z-10">
              <a 
                href="https://wa.me/923424960779" 
                target="_blank" 
                rel="noreferrer" 
                className="inline-flex items-center space-x-2 md:space-x-3 px-5 md:px-6 py-2.5 md:py-3 bg-royal text-white rounded-full text-xs md:text-sm font-semibold hover:bg-blue-600 transition-all duration-300 shadow-[0_0_15px_rgba(37,99,235,0.3)] hover:shadow-[0_0_25px_rgba(37,99,235,0.5)]"
              >
                <span>Let's Talk on WhatsApp</span>
                <div className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-white/20 flex items-center justify-center">
                  <ArrowRight size={14} weight="bold" />
                </div>
              </a>
            </div>
          </motion.div>

                              {/* Box 2: What I build */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1 flex flex-col rounded-[1.5rem] md:rounded-[2rem] overflow-hidden relative p-6 sm:p-8 bg-gradient-to-br from-[#0A1128] via-[#0f1d4a] to-royal text-white shadow-lg"
          >
            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/10 blur-2xl pointer-events-none" />
            <div className="relative flex flex-col h-full">
            <span className="relative text-[10px] md:text-xs font-bold tracking-widest uppercase text-blue-200">What I can build for you</span>
            <ul className="relative mt-5 space-y-4">
              {[
                ['SaaS apps & dashboards', 'Client portals, admin panels, subscriptions'],
                ['Online stores', 'Custom React + Laravel, or Shopify'],
                ['AI features', 'Content drafting, chat and voice agents'],
                ['APIs & integrations', 'Payments, WhatsApp, email, PDFs'],
              ].map(([title, desc]) => (
                <li key={title} className="flex gap-3">
                  <CheckCircle size={20} weight="fill" className="text-blue-300 shrink-0 mt-0.5" />
                  <span>
                    <span className="block text-sm font-semibold">{title}</span>
                    <span className="block text-xs text-blue-100/70 mt-0.5">{desc}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-6">
              <div className="pt-5 border-t border-white/15 flex flex-wrap gap-1.5">
                {['React', 'Next.js', 'Laravel', 'Python', 'PostgreSQL', 'Shopify'].map((t) => (
                  <span key={t} className="text-[10px] font-semibold text-blue-100 bg-white/10 rounded-full px-2.5 py-1">{t}</span>
                ))}
              </div>
            </div>
            </div>
          </motion.div>

          {/* Box 3 & 4: Stats (Smaller paddings on mobile) */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} className="bg-white rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 flex flex-col justify-start shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3 md:space-x-4 mb-4 md:mb-6">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-50 rounded-xl md:rounded-2xl flex items-center justify-center text-royal"><Briefcase size={20} className="md:w-6 md:h-6" weight="duotone" /></div>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#0A1128]">2+</h3>
            </div>
            <div>
              <p className="text-sm text-[#0A1128] font-bold mb-1">Years of Experience</p>
              <p className="text-xs text-gray-500 leading-relaxed">Building web applications and continuously learning modern tech stacks.</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 }} className="bg-white rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 flex flex-col justify-start shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3 md:space-x-4 mb-4 md:mb-6">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-50 rounded-xl md:rounded-2xl flex items-center justify-center text-royal"><FolderOpen size={20} className="md:w-6 md:h-6" weight="duotone" /></div>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#0A1128]">10+</h3>
            </div>
            <div>
              <p className="text-sm text-[#0A1128] font-bold mb-1">Projects Completed</p>
              <p className="text-xs text-gray-500 leading-relaxed">Successfully delivered e-commerce platforms, dashboards, and interactive sites.</p>
            </div>
          </motion.div>

          {/* Box 5: Freelance (p-6 on mobile) */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.5 }} className="bg-[#0A1128] rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 flex flex-col relative overflow-hidden shadow-xl border border-white/10">
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <div className="flex items-center space-x-2 mb-3 md:mb-4">
                  <CheckCircle size={18} weight="fill" className="text-green-400" />
                  <span className="text-gray-300 text-[10px] md:text-xs font-medium tracking-widest uppercase">Available for</span>
                </div>
                <h3 className="text-xl md:text-2xl font-serif font-bold text-white mb-2">Freelance</h3>
                <p className="text-gray-400 text-xs leading-relaxed mb-5 md:mb-6">Let's build something amazing together. I'm currently accepting new projects.</p>
              </div>
              <a href="#contact" className="inline-flex items-center space-x-2 px-4 py-2 md:px-5 md:py-2.5 bg-royal hover:bg-blue-600 rounded-lg md:rounded-xl text-white text-xs font-semibold transition-all w-max">
                <span>Start a Project</span>
                <ArrowRight size={14} weight="bold" />
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;