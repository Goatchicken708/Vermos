'use client';
import { useState, useMemo, useRef } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ToolCard from '@/components/ToolCard';
import toolsData from '@/data/tools.json';

const ALL_CATEGORIES = ['All', ...Array.from(new Set(toolsData.map(t => t.category))).sort()];

// Pick featured tools for the carousel (first 8)
const FEATURED = toolsData.slice(0, 8);

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const carouselRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    return toolsData.filter(tool => {
      const matchesSearch =
        tool.name.toLowerCase().includes(search.toLowerCase()) ||
        tool.description.toLowerCase().includes(search.toLowerCase()) ||
        tool.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()));
      const matchesCat = category === 'All' || tool.category === category;
      return matchesSearch && matchesCat;
    });
  }, [search, category]);

  const scrollCarousel = (dir: number) => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
    }
  };

  return (
    <>
      <Navbar />
      <main style={{ maxWidth: 1160, margin: '0 auto', padding: '0 24px 80px' }}>

        {/* ── Hero (Kimi style: bold headline + subhead + search) ── */}
        <section style={{ textAlign: 'center', paddingTop: 100, paddingBottom: 56, position: 'relative', overflow: 'hidden' }}>
          {/* Gradient mesh for glass contrast */}
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
            <div style={{ position: 'absolute', top: '-20%', right: '-10%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,150,199,0.12) 0%, transparent 70%)', filter: 'blur(60px)' }} />
            <div style={{ position: 'absolute', bottom: '-10%', left: '-5%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,197,255,0.15) 0%, transparent 70%)', filter: 'blur(50px)' }} />
            <div style={{ position: 'absolute', top: '30%', left: '60%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(215,201,245,0.12) 0%, transparent 70%)', filter: 'blur(40px)' }} />
          </div>
          {/* Stat badge */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
            <span className="stat-chip fade-in">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              {toolsData.length} Curated Dev Tools
            </span>
          </div>

          <h1 className="gradient-text fade-up" style={{
            fontFamily: "'SF Pro Display', -apple-system, sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            margin: '0 0 20px',
          }}>
            Free tools to start<br />building websites.
          </h1>

          <p className="fade-up" style={{
            animationDelay: '80ms',
            color: 'var(--text-secondary)',
            fontSize: 'clamp(1rem, 2vw, 1.15rem)',
            lineHeight: 1.7,
            margin: '0 auto 40px',
            maxWidth: 520,
          }}>
            A curated library of code editors, CSS generators, learning
            resources, and hosting — no credit card required.
          </p>

          {/* Search — glass input */}
          <div className="fade-up" style={{ animationDelay: '140ms', display: 'flex', justifyContent: 'center' }}>
            <div className="search-wrapper">
              <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                id="tool-search-input"
                className="search-input"
                type="text"
                placeholder="Search tools (e.g., 'gradient generator')"
                value={search}
                onChange={e => setSearch(e.target.value)}
                autoComplete="off"
              />
            </div>
          </div>


        </section>

        {/* ── Featured Carousel ────────────────────────────────── */}
        <section className="fade-up" style={{ animationDelay: '180ms', marginBottom: 56 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <div>
              <span className="section-label">Featured</span>
              <h2 style={{
                fontFamily: "'SF Pro Display', -apple-system, sans-serif",
                fontWeight: 700,
                fontSize: '1.4rem',
                color: 'var(--text-primary)',
                margin: 0,
                letterSpacing: '-0.02em',
              }}>
                Editor&apos;s picks
              </h2>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => scrollCarousel(-1)} className="carousel-arrow" aria-label="Scroll left">←</button>
              <button onClick={() => scrollCarousel(1)} className="carousel-arrow" aria-label="Scroll right">→</button>
            </div>
          </div>
          <div className="carousel-reel" ref={carouselRef}>
            {FEATURED.map(tool => (
              <Link href={`/tool/${tool.slug}`} key={tool.slug} className="carousel-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                  <img src={tool.logo} alt={tool.name} width={36} height={36}
                    style={{ borderRadius: 10, objectFit: 'cover', background: 'rgba(255,255,255,0.06)' }}
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                  <div>
                    <h3 style={{ fontFamily: 'SF Pro Display', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', margin: 0 }}>
                      {tool.name}
                    </h3>
                    <span style={{ fontSize: '0.72rem', color: 'var(--card-blue)', fontWeight: 500 }}>
                      {tool.category}
                    </span>
                  </div>
                </div>
                <p style={{
                  color: 'var(--text-secondary)', fontSize: '0.82rem', lineHeight: 1.5, margin: 0,
                  display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
                }}>{tool.description}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Category Filter (Kimi pastel badges) ────────────── */}
        <section
          aria-label="Category filter"
          style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 40, justifyContent: 'center' }}
          className="fade-up"
        >
          {ALL_CATEGORIES.map(cat => (
            <button
              key={cat}
              id={`filter-${cat.toLowerCase()}`}
              className={`category-badge${category === cat ? ' active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </section>

        {/* ── Results count ─────────────────────────────────── */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.87rem' }}>
            Showing <span style={{ color: 'var(--card-blue)', fontWeight: 600 }}>{filtered.length}</span> tool{filtered.length !== 1 ? 's' : ''}
            {category !== 'All' && <> in <span style={{ color: 'var(--card-blue)' }}>{category}</span></>}
            {search && <> matching <span style={{ color: 'var(--card-blue)' }}>&quot;{search}&quot;</span></>}
          </p>
          {(search || category !== 'All') && (
            <button
              id="clear-filters-btn"
              onClick={() => { setSearch(''); setCategory('All'); }}
              className="btn-ghost"
              style={{ padding: '6px 16px', fontSize: '0.8rem' }}
            >
              Clear filters
            </button>
          )}
        </div>

        {/* ── Tools Grid ───────────────────────────────────── */}
        {filtered.length > 0 ? (
          <div className="tools-grid" role="list" aria-label="Developer tools list">
            {filtered.map((tool, i) => (
              <div key={tool.slug} role="listitem">
                <ToolCard tool={tool} delay={i * 40} />
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '80px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }} className="fade-in">
            <div style={{ fontSize: '3rem' }}>🔍</div>
            <h2 style={{ fontFamily: 'SF Pro Display', fontWeight: 700, fontSize: '1.3rem', color: 'var(--text-primary)', margin: 0 }}>No tools found</h2>
            <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.92rem' }}>
              Try adjusting your search or clearing the category filter.
            </p>
            <button id="empty-state-clear-btn" onClick={() => { setSearch(''); setCategory('All'); }}
              className="btn-primary" style={{ marginTop: 8 }}>
              Show all tools
            </button>
          </div>
        )}

        {/* ── 3-Column Features (Kimi + Glass) ─────────────── */}
        <section style={{ marginTop: 80, textAlign: 'center' }}>
          <span className="section-label fade-up">Why Vermos?</span>
          <h2 className="fade-up" style={{
            fontFamily: "'SF Pro Display', -apple-system, sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
            color: 'var(--text-primary)',
            margin: '0 0 12px',
            letterSpacing: '-0.02em',
          }}>Pick a path.</h2>
          <p className="fade-up" style={{
            animationDelay: '60ms',
            color: 'var(--text-secondary)',
            fontSize: '0.95rem',
            margin: '0 auto 48px',
            maxWidth: 480,
          }}>
            Hand-picked tools with real descriptions — no ads, no fluff.
          </p>

          <div className="features-grid">
            {[
              { icon: '⚡', title: 'Curated Quality', desc: 'Every tool is manually reviewed and verified. Only the best make it.', boxClass: 'icon-box-peach' },
              { icon: '🔍', title: 'Instant Search', desc: 'Find exactly what you need in seconds. Search by name, category, or tags.', boxClass: 'icon-box-blue' },
              { icon: '🎯', title: 'Category Filters', desc: 'Browse tools by category — AI, CSS, React, APIs, Databases, and more.', boxClass: 'icon-box-mint' },
            ].map((f, i) => (
              <div key={f.title} className="feature-card fade-up" style={{ animationDelay: `${120 + i * 80}ms` }}>
                <div className={`icon-box ${f.boxClass}`} style={{ fontSize: '1.5rem' }}>{f.icon}</div>
                <h3 style={{
                  fontFamily: 'SF Pro Display',
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  color: 'var(--text-primary)',
                  margin: '0 0 8px',
                }}>{f.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.87rem', lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Newsletter (Kimi peach card + glass) ─────────── */}
        <section style={{ marginTop: 80 }}>
          <div className="newsletter-card fade-up" style={{ padding: '48px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 32 }}>
            <div style={{ maxWidth: 400 }}>
              <h2 style={{
                fontFamily: "'SF Pro Display', -apple-system, sans-serif",
                fontWeight: 700,
                fontSize: 'clamp(1.3rem, 3vw, 2rem)',
                color: 'var(--text-primary)',
                margin: '0 0 12px',
                letterSpacing: '-0.02em',
              }}>
                Get one tool tip every week.
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>
                No spam. One curated resource + a quick tip to help you ship faster.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <input
                type="email"
                className="glass-input"
                placeholder="Enter your email"
                style={{ minWidth: 220 }}
              />
              <button className="btn-primary">
                Join →
              </button>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
