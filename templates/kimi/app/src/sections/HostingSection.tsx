import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Rocket, Cloud, Github, ExternalLink, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HostingSectionProps {
  className?: string;
}

const hostingProviders = [
  {
    name: 'Vercel',
    description: 'Deploy frontend projects with instant previews and custom domains.',
    color: '#A8C5FF',
    icon: Rocket,
  },
  {
    name: 'Netlify',
    description: 'Drag-and-drop deploys + forms & serverless functions.',
    color: '#B8E8DA',
    icon: Cloud,
  },
  {
    name: 'GitHub Pages',
    description: 'Host static sites straight from your repository.',
    color: '#D7C9F5',
    icon: Github,
  },
];

export default function HostingSection({ className = '' }: HostingSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const starRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // Title and star entrance (0% - 30%)
      scrollTl
        .fromTo(titleRef.current, 
          { y: '-12vh', opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0
        )
        .fromTo(starRef.current, 
          { scale: 0, rotate: 25 }, 
          { scale: 1, rotate: 0, ease: 'none' }, 
          0.05
        );

      // Title and star exit (70% - 100%)
      scrollTl
        .to(titleRef.current, 
          { y: '-8vh', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .to(starRef.current, 
          { scale: 0.6, opacity: 0, ease: 'power2.in' }, 
          0.72
        );

      // Cards entrance with stagger (0% - 30%)
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        const staggerOffset = i * 0.025;
        
        scrollTl
          .fromTo(card, 
            { y: '70vh', rotate: -5, scale: 0.90, opacity: 0 }, 
            { y: 0, rotate: 0, scale: 1, opacity: 1, ease: 'none' }, 
            staggerOffset
          )
          .to(card, 
            { y: '-30vh', rotate: 4, scale: 0.96, opacity: 0, ease: 'power2.in' }, 
            0.7 + staggerOffset * 0.2
          );
      });

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hosting"
      className={`section-pinned bg-[#F6F7FA] ${className}`}
    >
      {/* Title with star */}
      <div ref={titleRef} className="absolute left-[7vw] top-[10vh] will-change-transform">
        <h2 className="text-[clamp(32px,3.6vw,52px)] font-bold text-[#101114]">
          Ship your site for free.
        </h2>
      </div>
      
      <div
        ref={starRef}
        className="absolute left-[42vw] top-[12vh] will-change-transform"
      >
        <Star className="w-8 h-8 text-[#FF6A3D] fill-[#FF6A3D]" />
      </div>

      {/* Hosting cards */}
      {hostingProviders.map((provider, index) => {
        const Icon = provider.icon;
        return (
          <div
            key={provider.name}
            ref={(el) => { cardsRef.current[index] = el; }}
            className="absolute top-[30vh] w-[26vw] h-[58vh] rounded-[28px] card-shadow p-7 flex flex-col cursor-pointer hover:scale-[1.02] transition-transform will-change-transform"
            style={{
              backgroundColor: provider.color,
              left: `${7 + index * 30}vw`,
            }}
          >
            <div className="w-14 h-14 rounded-2xl bg-white/40 flex items-center justify-center mb-6">
              <Icon className="w-7 h-7 text-[#101114]" />
            </div>
            <h3 className="text-xl font-bold text-[#101114] mb-3">
              {provider.name}
            </h3>
            <p className="text-[#101114]/70 leading-relaxed flex-1">
              {provider.description}
            </p>
            <div className="flex items-center gap-2 text-sm font-medium text-[#101114] mt-4">
              <span>Deploy now</span>
              <ExternalLink className="w-4 h-4" />
            </div>
          </div>
        );
      })}
    </section>
  );
}
