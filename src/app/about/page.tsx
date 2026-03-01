import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import toolsData from '@/data/tools.json';

export const metadata: Metadata = {
    title: 'About — Vermos',
    description: 'Learn about Vermos, a curated developer tools directory built for modern developers.',
};

const stats = [
    { label: 'Tools Curated', value: `${toolsData.length}+` },
    { label: 'Categories', value: `${new Set(toolsData.map(t => t.category)).size}` },
    { label: 'Days to Build', value: '10' },
    { label: 'Coffee Cups', value: '∞' },
];

export default function AboutPage() {
    return (
        <>
            <Navbar />
            <main style={{ maxWidth: 800, margin: '0 auto', padding: '64px 24px 100px' }}>

                {/* Hero */}
                <div style={{ textAlign: 'center', marginBottom: '72px' }}>
                    <h1 className="gradient-text fade-up" style={{
                        fontFamily: "'SF Pro Display', -apple-system, sans-serif",
                        fontWeight: 800,
                        fontSize: 'clamp(2.2rem, 5vw, 3.4rem)',
                        letterSpacing: '-0.03em',
                        margin: '0 0 20px',
                    }}>
                        About Vermos
                    </h1>
                    <p className="fade-up" style={{
                        animationDelay: '80ms',
                        color: 'var(--text-secondary)',
                        fontSize: '1.1rem',
                        lineHeight: 1.75,
                        margin: '0 auto',
                        maxWidth: 520,
                    }}>
                        A curated, beautifully designed directory for developers who want to
                        find the right tools without the noise.
                    </p>
                </div>

                {/* Stats */}
                <div className="fade-up" style={{
                    animationDelay: '120ms',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                    gap: '16px',
                    marginBottom: '64px',
                }}>
                    {stats.map(s => (
                        <div key={s.label} className="glass-card" style={{
                            borderRadius: 18,
                            padding: '28px 20px',
                            textAlign: 'center',
                        }}>
                            <div style={{
                                fontFamily: 'SF Pro Display',
                                fontWeight: 800,
                                fontSize: '2.2rem',
                                color: 'var(--accent-blue)',
                                marginBottom: 6,
                                letterSpacing: '-0.02em',
                            }}>{s.value}</div>
                            <div style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', fontWeight: 500 }}>{s.label}</div>
                        </div>
                    ))}
                </div>

                {/* Story */}
                <div className="glass-card fade-up" style={{
                    animationDelay: '160ms',
                    borderRadius: 24,
                    padding: '40px',
                    marginBottom: '32px',
                }}>
                    <h2 style={{
                        fontFamily: 'SF Pro Display', fontWeight: 700,
                        fontSize: '1.4rem', color: 'var(--text-primary)',
                        marginTop: 0, marginBottom: 16, letterSpacing: '-0.01em',
                    }}>The Story</h2>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, margin: '0 0 16px', fontSize: '0.98rem' }}>
                        Vermos was built because finding great developer tools is genuinely hard. You either
                        drown in Reddit threads, rely on word-of-mouth, or stumble across things by chance.
                    </p>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, margin: 0, fontSize: '0.98rem' }}>
                        The goal was simple: build a clean, searchable, category-filtered directory that feels
                        great to use — inspired by Apple&apos;s liquid glass aesthetic and optimized for the developers
                        who will actually use it every day.
                    </p>
                </div>

                {/* Tech */}
                <div className="glass-card fade-up" style={{
                    animationDelay: '200ms',
                    borderRadius: 24,
                    padding: '40px',
                }}>
                    <h2 style={{
                        fontFamily: 'SF Pro Display', fontWeight: 700,
                        fontSize: '1.4rem', color: 'var(--text-primary)',
                        marginTop: 0, marginBottom: 20, letterSpacing: '-0.01em',
                    }}>Built With</h2>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                        {[
                            'Next.js 15', 'TypeScript', 'Tailwind CSS', 'CSS Liquid Glass',
                            'SVG Filters', 'Apple Metal Shader inspiration',
                        ].map(tech => (
                            <span key={tech} className="tag-pill" style={{ fontSize: '0.82rem', padding: '5px 14px' }}>{tech}</span>
                        ))}
                    </div>
                </div>

            </main>
            <Footer />
        </>
    );
}
