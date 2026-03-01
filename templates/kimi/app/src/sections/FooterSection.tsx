import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Github, MessageCircle, BookOpen } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FooterSectionProps {
  className?: string;
}

const footerLinks = {
  tools: [
    { label: 'Code Editors', href: '#editors' },
    { label: 'CSS Generators', href: '#css' },
    { label: 'Hosting', href: '#hosting' },
    { label: 'Assets', href: '#categories' },
  ],
  learn: [
    { label: 'MDN', href: '#learn' },
    { label: 'freeCodeCamp', href: '#learn' },
    { label: 'JavaScript.info', href: '#learn' },
  ],
  community: [
    { label: 'GitHub', href: 'https://github.com', icon: Github },
    { label: 'Discord', href: '#', icon: MessageCircle },
    { label: 'DEV.to', href: '#', icon: BookOpen },
  ],
};

export default function FooterSection({ className = '' }: FooterSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const columnsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(headlineRef.current, 
        { y: 24, opacity: 0 }, 
        {
          y: 0, opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            end: 'top 50%',
            scrub: 0.5,
          }
        }
      );

      gsap.fromTo(columnsRef.current, 
        { y: 18, opacity: 0 }, 
        {
          y: 0, opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 45%',
            scrub: 0.5,
          }
        }
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      className={`relative bg-[#0B0D10] text-white py-[10vh] ${className}`}
    >
      <div className="px-[7vw]">
        <div className="flex flex-col lg:flex-row justify-between gap-12 mb-16">
          {/* Headline area */}
          <div ref={headlineRef} className="max-w-[46vw] will-change-transform">
            <h2 className="text-[clamp(32px,3.6vw,52px)] font-bold text-[#F6F7FA] mb-4">
              Build something today.
            </h2>
            <p className="text-[#6E727A] text-lg leading-relaxed">
              Start small. Use free tools. Learn in public.
            </p>
          </div>

          {/* Link columns */}
          <div
            ref={columnsRef}
            className="flex gap-16 lg:gap-24 will-change-transform"
          >
            {/* Tools column */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6E727A] mb-4">
                Tools
              </h4>
              <ul className="space-y-3">
                {footerLinks.tools.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[#F6F7FA]/80 hover:text-[#F6F7FA] transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Learn column */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6E727A] mb-4">
                Learn
              </h4>
              <ul className="space-y-3">
                {footerLinks.learn.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[#F6F7FA]/80 hover:text-[#F6F7FA] transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Community column */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6E727A] mb-4">
                Community
              </h4>
              <ul className="space-y-3">
                {footerLinks.community.map((link) => {
                  const Icon = link.icon;
                  return (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[#F6F7FA]/80 hover:text-[#F6F7FA] transition-colors text-sm flex items-center gap-2"
                      >
                        <Icon className="w-4 h-4" />
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-[#F6F7FA] flex items-center justify-center group-hover:scale-105 transition-transform">
              <Code2 className="w-4 h-4 text-[#0B0D10]" />
            </div>
            <span className="font-['Space_Grotesk'] font-bold text-sm text-[#F6F7FA]">
              DevTools
            </span>
          </a>

          <p className="text-xs text-[#6E727A]">
            © DevTools Library. Curated for beginners.
          </p>
        </div>
      </div>
    </footer>
  );
}
