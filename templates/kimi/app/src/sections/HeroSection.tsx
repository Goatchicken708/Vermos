import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, Sparkles, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  className?: string;
}

export default function HeroSection({ className = '' }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const imageCardRef = useRef<HTMLDivElement>(null);
  const badge1Ref = useRef<HTMLDivElement>(null);
  const badge2Ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Auto-play entrance animation on load
      const loadTl = gsap.timeline({ defaults: { ease: 'power2.out' } });
      
      loadTl
        .fromTo(headlineRef.current, 
          { x: -40, opacity: 0 }, 
          { x: 0, opacity: 1, duration: 0.8 }
        )
        .fromTo(subheadRef.current, 
          { y: 18, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.7 }, 
          '-=0.5'
        )
        .fromTo(searchRef.current, 
          { y: 24, scale: 0.98, opacity: 0 }, 
          { y: 0, scale: 1, opacity: 1, duration: 0.7 }, 
          '-=0.5'
        )
        .fromTo(imageCardRef.current, 
          { x: '18vw', rotate: 2, scale: 0.96, opacity: 0 }, 
          { x: 0, rotate: 0, scale: 1, opacity: 1, duration: 0.9 }, 
          '-=0.7'
        )
        .fromTo([badge1Ref.current, badge2Ref.current], 
          { scale: 0.8, y: -10, opacity: 0 }, 
          { scale: 1, y: 0, opacity: 1, duration: 0.5, stagger: 0.1 }, 
          '-=0.4'
        );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements when scrolling back to top
            gsap.set([headlineRef.current, subheadRef.current, searchRef.current], {
              x: 0, y: 0, opacity: 1
            });
            gsap.set(imageCardRef.current, { x: 0, rotate: 0, scale: 1, opacity: 1 });
            gsap.set([badge1Ref.current, badge2Ref.current], { y: 0, opacity: 1 });
          }
        }
      });

      // SETTLE phase (0% - 70%): hold position
      // EXIT phase (70% - 100%): animate out
      scrollTl
        .fromTo(headlineRef.current, 
          { x: 0, opacity: 1 }, 
          { x: '-18vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(subheadRef.current, 
          { y: 0, opacity: 1 }, 
          { y: '-10vh', opacity: 0, ease: 'power2.in' }, 
          0.72
        )
        .fromTo(searchRef.current, 
          { y: 0, opacity: 1 }, 
          { y: '-10vh', opacity: 0, ease: 'power2.in' }, 
          0.74
        )
        .fromTo(imageCardRef.current, 
          { x: 0, rotate: 0, scale: 1, opacity: 1 }, 
          { x: '18vw', rotate: -2, scale: 0.98, opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo([badge1Ref.current, badge2Ref.current], 
          { y: 0, opacity: 1 }, 
          { y: '-6vh', opacity: 0, ease: 'power2.in', stagger: 0.02 }, 
          0.75
        );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`section-pinned bg-[#F6F7FA] ${className}`}
    >
      {/* Dotted grid background */}
      <div className="absolute left-[7vw] top-[50vh] w-[34vw] h-[20vh] dotted-grid opacity-40" />

      {/* Headline */}
      <h1
        ref={headlineRef}
        className="absolute left-[7vw] top-[18vh] w-[46vw] text-[clamp(44px,5vw,72px)] font-bold text-[#101114] leading-[0.95] will-change-transform"
      >
        Free tools to start building websites.
      </h1>

      {/* Subheadline */}
      <p
        ref={subheadRef}
        className="absolute left-[7vw] top-[44vh] w-[34vw] text-[clamp(15px,1.1vw,18px)] text-[#6E727A] leading-relaxed will-change-transform"
      >
        A curated library of code editors, CSS generators, learning resources, and hosting—no credit card required.
      </p>

      {/* Search bar */}
      <div
        ref={searchRef}
        className="absolute left-[7vw] top-[56vh] w-[34vw] h-16 bg-white rounded-2xl card-shadow card-border flex items-center px-5 gap-3 will-change-transform"
      >
        <Search className="w-5 h-5 text-[#6E727A]" />
        <input
          type="text"
          placeholder="Search tools (e.g., 'gradient generator')"
          className="flex-1 bg-transparent text-sm text-[#101114] placeholder:text-[#6E727A]/60 outline-none"
        />
      </div>

      {/* Hero image card */}
      <div
        ref={imageCardRef}
        className="absolute left-[56vw] top-[14vh] w-[37vw] h-[72vh] rounded-[28px] overflow-hidden card-shadow will-change-transform"
      >
        <img
          src="/hero-person.jpg"
          alt="Person working at desk"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Floating badges */}
      <div
        ref={badge1Ref}
        className="absolute left-[62vw] top-[22vh] bg-[#D7C9F5] rounded-2xl px-4 py-3 flex items-center gap-2 card-shadow float-animation will-change-transform"
      >
        <Sparkles className="w-4 h-4 text-[#101114]" />
        <span className="text-sm font-semibold text-[#101114]">100% Free</span>
      </div>

      <div
        ref={badge2Ref}
        className="absolute left-[76vw] top-[62vh] bg-[#B8E8DA] rounded-2xl px-4 py-3 flex items-center gap-2 card-shadow float-animation will-change-transform"
        style={{ animationDelay: '0.5s' }}
      >
        <Heart className="w-4 h-4 text-[#101114]" />
        <span className="text-sm font-semibold text-[#101114]">Beginner friendly</span>
      </div>
    </section>
  );
}
