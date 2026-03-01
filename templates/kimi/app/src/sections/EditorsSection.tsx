import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, ExternalLink, Code2, Zap, FileJson } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

interface EditorsSectionProps {
  className?: string;
}

const editors = [
  {
    name: 'CodePen',
    description: 'Prototype HTML/CSS/JS instantly.',
    color: '#A8C5FF',
    icon: Code2,
  },
  {
    name: 'StackBlitz',
    description: 'Run Node.js projects in the browser.',
    color: '#B8E8DA',
    icon: Zap,
  },
  {
    name: 'JSFiddle',
    description: 'Quick snippets and sharing.',
    color: '#FFD7C5',
    icon: FileJson,
  },
];

export default function EditorsSection({ className = '' }: EditorsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const sparkleRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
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

      // Title and sparkle entrance (0% - 30%)
      scrollTl
        .fromTo(titleRef.current, 
          { x: '-18vw', opacity: 0 }, 
          { x: 0, opacity: 1, ease: 'none' }, 
          0
        )
        .fromTo(sparkleRef.current, 
          { scale: 0, rotate: -20 }, 
          { scale: 1, rotate: 0, ease: 'none' }, 
          0.05
        );

      // Title and sparkle exit (70% - 100%)
      scrollTl
        .to(titleRef.current, 
          { x: '-10vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .to(sparkleRef.current, 
          { scale: 0.6, opacity: 0, ease: 'power2.in' }, 
          0.72
        );

      // Featured card entrance (0% - 30%)
      scrollTl
        .fromTo(featuredRef.current, 
          { x: '-50vw', rotate: -4, scale: 0.92, opacity: 0 }, 
          { x: 0, rotate: 0, scale: 1, opacity: 1, ease: 'none' }, 
          0
        )
        .to(featuredRef.current, 
          { x: '-18vw', y: '-10vh', scale: 0.96, opacity: 0, ease: 'power2.in' }, 
          0.7
        );

      // Small cards entrance with stagger (0% - 30%)
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        const staggerOffset = i * 0.025;
        
        scrollTl
          .fromTo(card, 
            { x: '40vw', opacity: 0 }, 
            { x: 0, opacity: 1, ease: 'none' }, 
            staggerOffset
          )
          .to(card, 
            { x: '18vw', opacity: 0, ease: 'power2.in' }, 
            0.72 + staggerOffset * 0.2
          );
      });

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="editors"
      className={`section-pinned bg-[#F6F7FA] ${className}`}
    >
      {/* Title with sparkle */}
      <div ref={titleRef} className="absolute left-[7vw] top-[10vh] will-change-transform">
        <h2 className="text-[clamp(32px,3.6vw,52px)] font-bold text-[#101114]">
          Write code without the setup.
        </h2>
      </div>
      
      <div
        ref={sparkleRef}
        className="absolute left-[42vw] top-[12vh] will-change-transform"
      >
        <Sparkles className="w-8 h-8 text-[#FF6A3D]" />
      </div>

      {/* Featured editor card */}
      <div
        ref={featuredRef}
        className="absolute left-[7vw] top-[28vh] w-[40vw] h-[54vh] bg-[#D7C9F5] rounded-[28px] card-shadow p-8 flex flex-col justify-between will-change-transform"
      >
        <div>
          <div className="w-12 h-12 rounded-xl bg-white/40 flex items-center justify-center mb-6">
            <Code2 className="w-6 h-6 text-[#101114]" />
          </div>
          <h3 className="text-2xl font-bold text-[#101114] mb-3">
            VS Code for the Web
          </h3>
          <p className="text-[#101114]/70 leading-relaxed max-w-[90%]">
            A full editor in your browser. Intellisense, debugging, extensions—zero install.
          </p>
        </div>
        <Button
          className="bg-[#101114] hover:bg-[#2a2d35] text-white font-medium px-6 py-3 rounded-full text-sm w-fit flex items-center gap-2"
        >
          Open editor
          <ExternalLink className="w-4 h-4" />
        </Button>
      </div>

      {/* Small editor cards */}
      {editors.map((editor, index) => {
        const Icon = editor.icon;
        return (
          <div
            key={editor.name}
            ref={(el) => { cardsRef.current[index] = el; }}
            className="absolute left-[52vw] w-[18vw] h-[16vh] rounded-[18px] card-shadow p-5 flex flex-col justify-between cursor-pointer hover:scale-[1.03] transition-transform will-change-transform"
            style={{
              backgroundColor: editor.color,
              top: `${28 + index * 19}vh`,
            }}
          >
            <div className="flex items-start justify-between">
              <div className="w-10 h-10 rounded-xl bg-white/40 flex items-center justify-center">
                <Icon className="w-5 h-5 text-[#101114]" />
              </div>
              <ExternalLink className="w-4 h-4 text-[#101114]/50" />
            </div>
            <div>
              <h4 className="font-bold text-[#101114] mb-1">{editor.name}</h4>
              <p className="text-xs text-[#101114]/70">{editor.description}</p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
