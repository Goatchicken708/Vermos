import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ToolCard from '@/components/ToolCard';
import toolsData from '@/data/tools.json';
import type { Metadata } from 'next';

interface Props {
    params: Promise<{ slug: string }>;
}

const CATEGORY_MAP: Record<string, string> = {
    ai: 'AI', css: 'CSS', react: 'React', icons: 'Icons',
    api: 'API', animation: 'Animation', database: 'Database',
    devops: 'DevOps', design: 'Design', editor: 'Editor', productivity: 'Productivity',
};

export async function generateStaticParams() {
    const cats = [...new Set(toolsData.map(t => t.category.toLowerCase()))];
    return cats.map(c => ({ slug: c }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const cat = CATEGORY_MAP[slug] ?? slug;
    return {
        title: `${cat} Tools — Vermos`,
        description: `Browse the best ${cat} developer tools and resources on Vermos.`,
    };
}

export default async function CategoryPage({ params }: Props) {
    const { slug } = await params;
    const cat = CATEGORY_MAP[slug];
    if (!cat) notFound();

    const tools = toolsData.filter(t => t.category === cat);
    if (tools.length === 0) notFound();

    return (
        <>
            <Navbar />
            <main style={{ maxWidth: 1160, margin: '0 auto', padding: '56px 24px 80px' }}>
                {/* Header */}
                <div style={{ marginBottom: '48px' }}>
                    <span className="stat-chip fade-in" style={{ marginBottom: '20px', display: 'inline-flex' }}>
                        {tools.length} tools
                    </span>
                    <h1 className="fade-up" style={{
                        fontFamily: 'SF Pro Display, sans-serif',
                        fontWeight: 800,
                        fontSize: 'clamp(2rem, 4vw, 3rem)',
                        letterSpacing: '-0.03em',
                        margin: '12px 0 16px',
                        background: 'linear-gradient(135deg, #f0f0ff 0%, #a78bfa 60%, #6c63ff 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                    }}>
                        {cat} Tools
                    </h1>
                    <p className="fade-up" style={{
                        animationDelay: '60ms',
                        color: 'var(--text-secondary)',
                        fontSize: '1.05rem',
                        lineHeight: 1.7,
                        margin: 0,
                        maxWidth: 500,
                    }}>
                        Browse the best {cat.toLowerCase()} tools and resources for developers.
                    </p>
                </div>

                {/* Grid */}
                <div className="tools-grid">
                    {tools.map((tool, i) => (
                        <ToolCard key={tool.slug} tool={tool} delay={i * 50} />
                    ))}
                </div>
            </main>
            <Footer />
        </>
    );
}
