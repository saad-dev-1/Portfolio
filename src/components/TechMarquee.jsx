import { SiReact, SiLaravel, SiNextdotjs, SiTypescript, SiTailwindcss, SiPostgresql, SiMysql, SiShopify, SiPython, SiFastapi, SiInertia, SiGooglegemini, SiVercel, SiGit } from 'react-icons/si';

const items = [
  ['React', <SiReact />], ['Laravel', <SiLaravel />], ['Next.js', <SiNextdotjs />], ['TypeScript', <SiTypescript />],
  ['Tailwind CSS', <SiTailwindcss />], ['Inertia.js', <SiInertia />], ['PostgreSQL', <SiPostgresql />], ['MySQL', <SiMysql />],
  ['Shopify', <SiShopify />], ['Python', <SiPython />], ['FastAPI', <SiFastapi />], ['Gemini AI', <SiGooglegemini />],
  ['Vercel', <SiVercel />], ['Git', <SiGit />],
];

/** A slow, endless strip of the stack, right under the hero. */
const TechMarquee = () => (
  <div className="relative border-y border-white/5 bg-[#070d20] py-6 overflow-hidden" aria-label="Technologies I use">
    <div className="absolute inset-y-0 left-0 w-24 sm:w-40 bg-gradient-to-r from-[#070d20] to-transparent z-10 pointer-events-none" />
    <div className="absolute inset-y-0 right-0 w-24 sm:w-40 bg-gradient-to-l from-[#070d20] to-transparent z-10 pointer-events-none" />
    <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
      {[0, 1].map((copy) => (
        <ul key={copy} className="flex shrink-0 items-center gap-12 sm:gap-16 pr-12 sm:pr-16" aria-hidden={copy === 1}>
          {items.map(([name, icon]) => (
            <li key={name} className="flex items-center gap-3 text-gray-500 hover:text-white transition-colors whitespace-nowrap">
              <span className="text-2xl">{icon}</span>
              <span className="text-sm font-medium tracking-wide">{name}</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  </div>
);

export default TechMarquee;
