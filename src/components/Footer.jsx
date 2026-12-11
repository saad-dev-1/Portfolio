import { FaGithub, FaInstagram, FaFacebookF, FaEnvelope, FaWhatsapp } from 'react-icons/fa6';
import { DownloadSimple, ArrowUpRight } from '@phosphor-icons/react';
import { projects } from '../data/projects';

const socials = [
  { label: 'GitHub', icon: <FaGithub size={18} />, href: 'https://github.com/saad-dev-1', color: 'hover:text-white' },
  { label: 'WhatsApp', icon: <FaWhatsapp size={18} />, href: 'https://wa.me/923424960779', color: 'hover:text-[#25D366]' },
  { label: 'Instagram', icon: <FaInstagram size={16} />, href: 'https://www.instagram.com/saadahm__x', color: 'hover:text-[#E1306C]' },
  { label: 'Facebook', icon: <FaFacebookF size={16} />, href: 'https://www.facebook.com/share/1EHYdxkVJC/', color: 'hover:text-[#1877F2]' },
  { label: 'Email', icon: <FaEnvelope size={16} />, href: 'mailto:sa1717595@gmail.com', color: 'hover:text-blue-300' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const live = projects.filter((p) => p.liveLink);

  return (
    <footer className="relative bg-[#050a1c] text-white border-t border-white/5 overflow-hidden">
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[260px] bg-royal/10 blur-[120px] rounded-full pointer-events-none" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-5 md:px-12 py-12 md:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
        {/* Brand */}
        <div className="lg:col-span-1">
          <a href="#home" className="text-2xl md:text-3xl font-serif font-bold">SA<span className="text-royal">.</span></a>
          <p className="text-gray-400 text-sm mt-4 leading-relaxed max-w-xs">
            Full-stack developer building SaaS apps, online stores and AI tools with React, Next.js, Laravel and Python.
          </p>
          <a
            href="/Saad_Ahmad_CV.pdf"
            download
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-gray-200 hover:border-royal hover:text-white transition-colors"
          >
            Download CV <DownloadSimple weight="bold" />
          </a>
        </div>

        {/* Pages */}
        <div className="lg:mx-auto">
          <h4 className="text-white font-semibold mb-4 md:mb-5 text-xs md:text-sm uppercase tracking-wider">Pages</h4>
          <ul className="space-y-2.5 md:space-y-3 text-sm text-gray-400">
            {['Home', 'About', 'Projects', 'Skills', 'Contact'].map((link) => (
              <li key={link}><a href={`#${link.toLowerCase()}`} className="hover:text-blue-300 transition-colors">{link}</a></li>
            ))}
          </ul>
        </div>

        {/* Live projects */}
        <div className="lg:mx-auto">
          <h4 className="text-white font-semibold mb-4 md:mb-5 text-xs md:text-sm uppercase tracking-wider">Live projects</h4>
          <ul className="space-y-2.5 md:space-y-3 text-sm text-gray-400">
            {live.map((p) => (
              <li key={p.slug}>
                <a href={p.liveLink} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 hover:text-blue-300 transition-colors">
                  {p.title}
                  <ArrowUpRight size={13} weight="bold" className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Connect */}
        <div className="lg:ml-auto">
          <h4 className="text-white font-semibold mb-4 md:mb-5 text-xs md:text-sm uppercase tracking-wider">Let's connect</h4>
          <div className="flex flex-wrap gap-2.5 md:gap-3">
            {socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={social.label} className={`w-10 h-10 md:w-11 md:h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 ${social.color} hover:border-current hover:bg-white/10 transition-all duration-300 hover:-translate-y-1`}>
                {social.icon}
              </a>
            ))}
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm text-gray-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            Available for new projects
          </p>
        </div>
      </div>

      <div className="relative border-t border-white/5 bg-[#030712]">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-5 md:py-6 flex flex-col sm:flex-row gap-2 justify-between items-center text-xs md:text-sm text-gray-500">
          <p>© {currentYear} Saad Ahmad. All rights reserved.</p>
          <p>Designed and built by me, with React and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
