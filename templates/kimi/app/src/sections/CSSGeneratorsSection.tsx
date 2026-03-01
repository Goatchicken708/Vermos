import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Palette, BoxSelect, GlassWater, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CSSGeneratorsSectionProps {
  className?: string;
}

const generators = [
  {
    name: 'Gradient Generator',
    description: 'Create linear & radial gradients, copy CSS in one click.',
    color: '#A8C5FF',
    icon: Palette,
  },
  {
    name: 'Box Shadow Builder',
    description: 'Preview layers, blur, spread—then paste the code.',
    color: '#B8E8DA',
    icon: BoxSelect,
  },
  {
    name: 'Glassmorphism Maker',
    description: 'Translucency, blur, and border presets for modern UI.',
    color: '#D7C9F5',
    icon: GlassWater,
  },
];

export default function CSSGeneratorsSection({ className = '' }: CSSGeneratorsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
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

      // Title entrance (0% - 30%)
      scrollTl
        .fromTo(titleRef.current, 
          { y: '-14vh', opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0
        )
        .to(titleRef.current, 
          { y: '-8vh', opacity: 0, ease: 'power2.in' }, 
          0.7
        );

      // Cards entrance with stagger (0% - 30%)
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        const staggerOffset = i * 0.025;
        
        scrollTl
          .fromTo(card, 
            { y: '70vh', rotate: 5, scale: 0.90, opacity: 0 }, 
            { y: 0, rotate: 0, scale: 1, opacity: 1, ease: 'none' }, 
            staggerOffset
          )
          .to(card, 
            { y: '-30vh', rotate: -4, scale: 0.96, opacity: 0, ease: 'power2.in' }, 
            0.7 + staggerOffset * 0.2
          );
      });

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="css"
      className={`section-pinned bg-[#F6F7FA] ${className}`}
    >
      {/* Dotted grid background */}
      <div className="absolute left-[4vw] top-[26vh] w-[92vw] h-[64vh] dotted-grid opacity-30" />

      {/* Title */}
      <h2
        ref={titleRef}
        className="absolute left-[7vw] top-[10vh] text-[clamp(32px,3.6vw,52px)] font-bold text-[#101114] will-change-transform"
      >
        Style faster with visual tools.
      </h2>

      {/* Generator cards */}
      {generators.map((generator, index) => {
        const Icon = generator.icon;
        return (
          <div
            key={generator.name}
            ref={(el) => { cardsRef.current[index] = el; }}
            className="absolute top-[30vh] w-[26vw] h-[58vh] rounded-[28px] card-shadow p-7 flex flex-col cursor-pointer hover:scale-[1.02] transition-transform will-change-transform"
            style={{
              backgroundColor: generator.color,
              left: `${7 + index * 30}vw`,
            }}
          >
            <div className="w-14 h-14 rounded-2xl bg-white/40 flex items-center justify-center mb-6">
              <Icon className="w-7 h-7 text-[#101114]" />
            </div>
            <h3 className="text-xl font-bold text-[#101114] mb-3">
              {generator.name}
            </h3>
            <p className="text-[#101114]/70 leading-relaxed flex-1">
              {generator.description}
            </p>
            <div className="flex items-center gap-2 text-sm font-medium text-[#101114] mt-4">
              <span>Try it</span>
              <ExternalLink className="w-4 h-4" />
            </div>
          </div>
        );
      })}
    </section>
  );
}
