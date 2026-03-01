'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

interface Tool {
    slug: string;
    name: string;
    description: string;
    category: string;
    tags: string[];
    logo: string;
    website: string;
}

interface ToolCardProps {
    tool: Tool;
    delay?: number;
}

export default function ToolCard({ tool, delay = 0 }: ToolCardProps) {
    const [imgError, setImgError] = useState(false);

    return (
        <Link
            href={`/tool/${tool.slug}`}
            className="tool-card fade-up"
            id={`tool-card-${tool.slug}`}
            style={{ animationDelay: `${delay}ms` }}
        >
            <div className="tool-card-shine" />

            {/* Header row */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', marginBottom: '14px' }}>
                {/* Logo */}
                <div style={{
                    width: 48, height: 48,
                    borderRadius: 12,
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid var(--border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0, overflow: 'hidden',
                }}>
                    {!imgError ? (
                        <Image
                            src={tool.logo}
                            alt={`${tool.name} logo`}
                            width={32}
                            height={32}
                            style={{ objectFit: 'contain', width: 32, height: 32 }}
                            onError={() => setImgError(true)}
                            unoptimized
                        />
                    ) : (
                        <span style={{
                            fontFamily: 'SF Pro Display',
                            fontWeight: 800,
                            fontSize: '1.1rem',
                            color: 'var(--accent-blue)',
                        }}>{tool.name[0]}</span>
                    )}
                </div>

                {/* Name + category */}
                <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 style={{
                        margin: '0 0 4px',
                        fontFamily: "'SF Pro Display', -apple-system, sans-serif",
                        fontWeight: 700,
                        fontSize: '1rem',
                        color: 'var(--text-primary)',
                        letterSpacing: '-0.01em',
                    }}>{tool.name}</h3>
                    <span className="tag-pill" style={{ fontSize: '0.68rem' }}>{tool.category}</span>
                </div>

                {/* External link icon */}
                <svg
                    width="14" height="14" viewBox="0 0 24 24" fill="none"
                    stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round"
                    style={{ flexShrink: 0, marginTop: 2, opacity: 0.6 }}
                >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
            </div>

            {/* Description */}
            <p style={{
                margin: '0 0 16px',
                color: 'var(--text-secondary)',
                fontSize: '0.87rem',
                lineHeight: 1.6,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
            }}>{tool.description}</p>

            {/* Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {tool.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="tag-pill">{tag}</span>
                ))}
            </div>
        </Link>
    );
}
