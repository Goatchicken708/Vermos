import Link from 'next/link';

const navLinks = [
    { label: 'Tools', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
    return (
        <nav className="navbar" id="main-nav">
            {/* Logo */}
            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
                <div
                    style={{
                        width: 36,
                        height: 36,
                        borderRadius: 12,
                        background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'transform 0.2s',
                        fontSize: '1rem',
                        fontWeight: 700,
                        color: '#fff',
                    }}
                >
                    V
                </div>
                <span
                    style={{
                        fontFamily: "'SF Pro Display', -apple-system, sans-serif",
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        color: 'var(--text-primary)',
                        letterSpacing: '-0.02em',
                    }}
                >
                    Vermos
                </span>
            </Link>

            {/* Nav Links */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {navLinks.map((link) => (
                    <Link
                        key={link.label}
                        href={link.href}
                        className="btn-ghost"
                        style={{
                            fontSize: '0.85rem',
                            padding: '8px 20px',
                        }}
                    >
                        {link.label}
                    </Link>
                ))}
                <Link
                    href="/contact"
                    className="btn-primary"
                    style={{
                        fontSize: '0.85rem',
                        padding: '10px 24px',
                        marginLeft: 4,
                    }}
                >
                    Submit a tool
                </Link>
            </div>
        </nav>
    );
}
