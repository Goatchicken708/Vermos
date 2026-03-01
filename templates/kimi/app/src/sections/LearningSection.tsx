import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface LearningSectionProps {
  className?: string;
}

const resources = [
  {
    name: 'MDN Web Docs',
    description: 'The most reliable reference for HTML, CSS, and JavaScript.',
    color: '#A8C5FF',
    image: '/learning-mdn.jpg',
  },
  {
    name: 'freeCodeCamp',
    description: 'A free curriculum with projects and certifications.',
    color: '#B8E8DA',
    image: '/learning-fcc.jpg',
  },
  {
    name: 'JavaScript.info',
    description: 'A modern tutorial from the basics to advanced topics.',
    color: '#D7C9F5',
    image: '/learning-js.jpg',
  },
];

export default function LearningSection({ className = '' }: LearningSectionProps) {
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
          { x: '-18vw', opacity: 0 }, 
          { x: 0, opacity: 1, ease: 'none' }, 
          0
        )
        .to(titleRef.current, 
          { x: '-10vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        );

      // Cards entrance with stagger (0% - 30%)
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        const staggerOffset = i * 0.025;
        
        scrollTl
          .fromTo(card, 
            { x: '60vw', rotate: 6, scale: 0.92, opacity: 0 }, 
            { x: 0, rotate: 0, scale: 1, opacity: 1, ease: 'none' }, 
            staggerOffset
          )
          .to(card, 
            { x: '-18vw', rotate: -4, scale: 0.97, opacity: 0, ease: 'power2.in' }, 
            0.7 + staggerOffset * 0.2
          );
      });

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="learn"
      className={`section-pinned bg-[#F6F7FA] ${className}`}
    >
      {/* Title */}
      <h2
        ref={titleRef}
        className="absolute left-[7vw] top-[10vh] text-[clamp(32px,3.6vw,52px)] font-bold text-[#101114] will-change-transform"
      >
        Learn as you build.
      </h2>

      {/* Resource cards */}
      {resources.map((resource, index) => (
        <div
          key={resource.name}
          ref={(el) => { cardsRef.current[index] = el; }}
          className="absolute top-[30vh] w-[26vw] h-[58vh] rounded-[28px] card-shadow overflow-hidden cursor-pointer hover:scale-[1.02] transition-transform will-change-transform"
          style={{
            left: `${7 + index * 30}vw`,
          }}
        >
          {/* Image area */}
          <div className="h-[55%] overflow-hidden">
            <img
              src={resource.image}
              alt={resource.name}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Content area */}
          <div 
            className="h-[45%] p-6 flex flex-col"
            style={{ backgroundColor: resource.color }}
          >
            <h3 className="text-xl font-bold text-[#101114] mb-2">
              {resource.name}
            </h3>
            <p className="text-[#101114]/70 text-sm leading-relaxed flex-1">
              {resource.description}
            </p>
            <div className="flex items-center gap-2 text-sm font-medium text-[#101114] mt-3">
              <span>Start learning</span>
              <ExternalLink className="w-4 h-4" />
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
