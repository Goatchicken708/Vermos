import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code, Palette, BookOpen, Globe, Image } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CategoriesSectionProps {
  className?: string;
}

const categories = [
  {
    title: 'Code Editors',
    description: 'Write & run code',
    color: '#A8C5FF',
    icon: Code,
  },
  {
    title: 'CSS Generators',
    description: 'Visual styles, fast',
    color: '#B8E8DA',
    icon: Palette,
  },
  {
    title: 'Learning',
    description: 'Courses & docs',
    color: '#D7C9F5',
    icon: BookOpen,
  },
  {
    title: 'Hosting',
    description: 'Ship for free',
    color: '#FFD7C5',
    icon: Globe,
  },
  {
    title: 'Assets',
    description: 'Icons, fonts, photos',
    color: '#FCE7A0',
    icon: Image,
  },
];

export default function CategoriesSection({ className = '' }: CategoriesSectionProps) {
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

      // Title animation
      scrollTl
        .fromTo(titleRef.current, 
          { y: '-12vh', opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0
        )
        .to(titleRef.current, 
          { y: '-8vh', opacity: 0, ease: 'power2.in' }, 
          0.7
        );

      // Cards entrance (0% - 30%) with stagger
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        const staggerOffset = i * 0.02;
        
        scrollTl
          .fromTo(card, 
            { y: '60vh', rotate: -6, scale: 0.92, opacity: 0 }, 
            { y: 0, rotate: 0, scale: 1, opacity: 1, ease: 'none' }, 
            staggerOffset
          )
          .to(card, 
            { y: '-40vh', rotate: 6, scale: 0.96, opacity: 0, ease: 'power2.in' }, 
            0.7 + staggerOffset * 0.3
          );
      });

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="categories"
      className={`section-pinned bg-[#F6F7FA] ${className}`}
    >
      {/* Title */}
      <h2
        ref={titleRef}
        className="absolute left-1/2 top-[10vh] -translate-x-1/2 text-[clamp(32px,3.6vw,52px)] font-bold text-[#101114] text-center will-change-transform"
      >
        Pick a path.
      </h2>

      {/* Category cards */}
      <div className="absolute left-1/2 top-[52vh] -translate-x-1/2 -translate-y-1/2 flex items-center">
        {categories.map((category, index) => {
          const Icon = category.icon;
          return (
            <div
              key={category.title}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="relative w-[17vw] h-[52vh] rounded-[28px] card-shadow flex flex-col items-center justify-center p-6 cursor-pointer hover:scale-[1.02] transition-transform will-change-transform"
              style={{
                backgroundColor: category.color,
                marginLeft: index > 0 ? '-2.2vw' : 0,
                zIndex: categories.length - index,
              }}
            >
              <div className="w-14 h-14 rounded-2xl bg-white/40 flex items-center justify-center mb-6">
                <Icon className="w-7 h-7 text-[#101114]" />
              </div>
              <h3 className="text-xl font-bold text-[#101114] text-center mb-2">
                {category.title}
              </h3>
              <p className="text-sm text-[#101114]/70 text-center">
                {category.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
