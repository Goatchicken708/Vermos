import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Sparkles, Zap, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

interface NewsletterSectionProps {
  className?: string;
}

export default function NewsletterSection({ className = '' }: NewsletterSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const iconsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Flowing section animation
      gsap.fromTo(cardRef.current, 
        { y: '10vh', scale: 0.96, opacity: 0 }, 
        {
          y: 0, scale: 1, opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 25%',
            scrub: 0.5,
          }
        }
      );

      gsap.fromTo(contentRef.current, 
        { x: '-6vw', opacity: 0 }, 
        {
          x: 0, opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: 'top 30%',
            scrub: 0.5,
          }
        }
      );

      iconsRef.current.forEach((icon, i) => {
        if (!icon) return;
        gsap.fromTo(icon, 
          { scale: 0.7, rotate: -15, opacity: 0 }, 
          {
            scale: 1, rotate: 0, opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: `top ${70 - i * 5}%`,
              end: `top ${25 - i * 5}%`,
              scrub: 0.5,
            }
          }
        );
      });

    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`relative bg-[#F6F7FA] py-[10vh] ${className}`}
    >
      <div
        ref={cardRef}
        className="mx-auto w-[86vw] min-h-[74vh] bg-[#FFD7C5] rounded-[28px] card-shadow relative overflow-hidden will-change-transform"
      >
        {/* Decorative icons */}
        <div
          ref={(el) => { iconsRef.current[0] = el; }}
          className="absolute right-[10vw] top-[18vh] will-change-transform"
        >
          <div className="w-16 h-16 rounded-2xl bg-white/40 flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-[#101114]" />
          </div>
        </div>
        
        <div
          ref={(el) => { iconsRef.current[1] = el; }}
          className="absolute right-[18vw] top-[46vh] will-change-transform"
        >
          <div className="w-14 h-14 rounded-xl bg-white/40 flex items-center justify-center">
            <Zap className="w-7 h-7 text-[#101114]" />
          </div>
        </div>
        
        <div
          ref={(el) => { iconsRef.current[2] = el; }}
          className="absolute right-[8vw] top-[56vh] will-change-transform"
        >
          <div className="w-12 h-12 rounded-xl bg-white/40 flex items-center justify-center">
            <Mail className="w-6 h-6 text-[#101114]" />
          </div>
        </div>

        {/* Content */}
        <div
          ref={contentRef}
          className="pl-[6vw] pt-[10vh] max-w-[44vw] will-change-transform"
        >
          <h2 className="text-[clamp(32px,3.6vw,52px)] font-bold text-[#101114] mb-6">
            Get one tool tip every week.
          </h2>
          <p className="text-[#101114]/70 text-lg leading-relaxed mb-8 max-w-[34vw]">
            No spam. One curated resource + a quick tip to help you ship faster.
          </p>

          <form onSubmit={handleSubmit} className="flex gap-3 max-w-[400px]">
            <div className="flex-1 relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full h-14 bg-white rounded-2xl px-5 text-sm text-[#101114] placeholder:text-[#6E727A]/60 outline-none card-border"
                disabled={isSubmitted}
              />
            </div>
            <Button
              type="submit"
              disabled={isSubmitted}
              className="h-14 px-6 bg-[#101114] hover:bg-[#2a2d35] text-white font-medium rounded-2xl text-sm flex items-center gap-2 transition-all hover:scale-105 disabled:opacity-70"
            >
              {isSubmitted ? (
                'Subscribed!'
              ) : (
                <>
                  Join
                  <Send className="w-4 h-4" />
                </>
              )}
            </Button>
          </form>

          <p className="text-xs text-[#101114]/50 mt-4">
            Unsubscribe anytime. We never share your email.
          </p>
        </div>
      </div>
    </section>
  );
}
