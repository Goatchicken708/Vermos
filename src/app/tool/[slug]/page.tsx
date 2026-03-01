import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ToolCard from '@/components/ToolCard';
import toolsData from '@/data/tools.json';
import type { Metadata } from 'next';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return toolsData.map(t => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const tool = toolsData.find(t => t.slug === slug);
    if (!tool) return { title: 'Tool Not Found — Vermos' };
    return {
        title: `${tool.name} — Vermos`,
        description: tool.description,
    };
}

export default async function ToolPage({ params }: Props) {
    const { slug } = await params;
    const tool = toolsData.find(t => t.slug === slug);
    if (!tool) notFound();

    const related = toolsData
        .filter(t => t.category === tool.category && t.slug !== tool.slug)
        .slice(0, 3);

    return (
        <>
            <Navbar />
            <main style={{ maxWidth: 860, margin: '0 auto', padding: '48px 24px 80px' }}>

                {/* Back */}
                <Link href="/" id="back-to-tools-link" style={{
                    display: 'inline-flex', alignItems: 'center', gap: '6px',
                    color: 'var(--text-muted)', fontSize: '0.87rem', textDecoration: 'none',
                    marginBottom: 36, transition: 'color 0.2s',
                }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent-2)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                    Back to tools
                </Link>

                {/* Tool Hero Card */}
                <div style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid var(--border)',
                    borderRadius: 24,
                    padding: '40px',
                    marginBottom: '40px',
                }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '24px', flexWrap: 'wrap' }}>
                        {/* Logo */}
                        <div style={{
                            width: 80, height: 80,
                            borderRadius: 20,
                            background: 'rgba(255,255,255,0.07)',
                            border: '1px solid var(--border)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            flexShrink: 0, overflow: 'hidden',
                        }}>
                            <Image
                                src={tool.logo}
                                alt={`${tool.name} logo`}
                                width={52}
                                height={52}
                                style={{ objectFit: 'contain' }}
                                unoptimized
                            />
                        </div>

                        <div style={{ flex: 1, minWidth: 200 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '10px' }}>
                                <h1 style={{
                                    margin: 0,
                                    fontFamily: 'SF Pro Display, sans-serif',
                                    fontWeight: 800,
                                    fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                                    color: 'var(--text-primary)',
                                    letterSpacing: '-0.02em',
                                }}>{tool.name}</h1>
                                <Link href={`/category/${tool.category.toLowerCase()}`}>
                                    <span className="tag-pill" style={{ fontSize: '0.78rem', padding: '4px 14px' }}>{tool.category}</span>
                                </Link>
                            </div>

                            <p style={{
                                color: 'var(--text-secondary)',
                                fontSize: '1.05rem',
                                lineHeight: 1.7,
                                margin: '0 0 24px',
                            }}>{tool.description}</p>

                            {/* Tags */}
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
                                {tool.tags.map(tag => (
                                    <span key={tag} className="tag-pill">{tag}</span>
                                ))}
                            </div>

                            {/* CTA */}
                            <a
                                id={`visit-${tool.slug}-btn`}
                                href={tool.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-liquid"
                                style={{ display: 'inline-flex' }}
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                    <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
                                </svg>
                                Visit Website
                            </a>
                        </div>
                    </div>
                </div>

                {/* Related Tools */}
                {related.length > 0 && (
                    <section>
                        <h2 style={{
                            fontFamily: 'SF Pro Display, sans-serif',
                            fontWeight: 700,
                            fontSize: '1.2rem',
                            color: 'var(--text-primary)',
                            marginBottom: '20px',
                            letterSpacing: '-0.01em',
                        }}>
                            More in{' '}
                            <span style={{ color: 'var(--accent-2)' }}>{tool.category}</span>
                        </h2>
                        <div className="tools-grid">
                            {related.map((t, i) => (
                                <ToolCard key={t.slug} tool={t} delay={i * 60} />
                            ))}
                        </div>
                    </section>
                )}
            </main>
            <Footer />
        </>
    );
}
