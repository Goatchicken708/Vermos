import Link from 'next/link';

const footerLinks = {
    tools: [
        { label: 'Code Editors', href: '/' },
        { label: 'CSS Generators', href: '/' },
        { label: 'Hosting', href: '/' },
        { label: 'Assets', href: '/' },
    ],
    learn: [
        { label: 'MDN', href: 'https://developer.mozilla.org' },
        { label: 'freeCodeCamp', href: 'https://freecodecamp.org' },
        { label: 'JavaScript.info', href: 'https://javascript.info' },
    ],
    project: [
        { label: 'About', href: '/about' },
        { label: 'Contact', href: '/contact' },
        { label: 'Splash', href: '/splash' },
    ],
};

const socialLinks = [
    { label: '𝕏', href: '#' },
    { label: 'GH', href: '#' },
    { label: 'DC', href: '#' },
];

export default function Footer() {
    return (
        <footer className="footer">
            {/* Top: headline + columns */}
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 48, marginBottom: 48, flexWrap: 'wrap' }}>
                {/* Headline */}
                <div style={{ maxWidth: 420 }}>
                    <h2
                        style={{
                            fontFamily: "'SF Pro Display', -apple-system, sans-serif",
                            fontSize: 'clamp(28px, 3.2vw, 44px)',
                            fontWeight: 700,
                            color: '#F6F7FA',
                            lineHeight: 1,
                            marginBottom: 12,
                            letterSpacing: '-0.02em',
                        }}
                    >
                        Build something today.
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6 }}>
                        Start small. Use free tools. Learn in public.
                    </p>
                </div>

                {/* Link Columns */}
                <div style={{ display: 'flex', gap: 64, flexWrap: 'wrap' }}>
                    {/* Tools */}
                    <div>
                        <h4 className="footer-heading">Tools</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                            {footerLinks.tools.map((link) => (
                                <li key={link.label}>
                                    <Link href={link.href} className="footer-link">{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Learn */}
                    <div>
                        <h4 className="footer-heading">Learn</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                            {footerLinks.learn.map((link) => (
                                <li key={link.label}>
                                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="footer-link">{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Project */}
                    <div>
                        <h4 className="footer-heading">Project</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                            {footerLinks.project.map((link) => (
                                <li key={link.label}>
                                    <Link href={link.href} className="footer-link">{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div
                style={{
                    borderTop: '1px solid rgba(255,255,255,0.08)',
                    paddingTop: 24,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 16,
                }}
            >
                {/* Logo */}
                <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
                    <div
                        style={{
                            width: 32,
                            height: 32,
                            borderRadius: 10,
                            background: '#F6F7FA',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 700,
                            fontSize: '0.8rem',
                            color: '#0B0D10',
                        }}
                    >
                        V
                    </div>
                    <span
                        style={{
                            fontFamily: "'SF Pro Display', -apple-system, sans-serif",
                            fontWeight: 700,
                            fontSize: '0.85rem',
                            color: '#F6F7FA',
                        }}
                    >
                        Vermos
                    </span>
                </Link>

                {/* Social */}
                <div style={{ display: 'flex', gap: 8 }}>
                    {socialLinks.map((s) => (
                        <a key={s.label} href={s.href} className="footer-social-icon">
                            {s.label}
                        </a>
                    ))}
                </div>

                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    © Vermos. Curated developer tools directory.
                </p>
            </div>
        </footer>
    );
}
