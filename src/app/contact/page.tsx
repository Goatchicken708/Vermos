import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
    title: 'Contact — Vermos',
    description: 'Get in touch with the Vermos team. Suggest a tool, report an issue, or just say hi.',
};

export default function ContactPage() {
    return (
        <>
            <Navbar />
            <main style={{ maxWidth: 680, margin: '0 auto', padding: '64px 24px 100px' }}>

                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '56px' }}>
                    <h1 className="fade-up" style={{
                        fontFamily: "'SF Pro Display', -apple-system, sans-serif",
                        fontWeight: 800,
                        fontSize: 'clamp(2rem, 5vw, 3rem)',
                        letterSpacing: '-0.03em',
                        margin: '0 0 16px',
                        background: 'linear-gradient(135deg, #f0f0ff 0%, #a78bfa 55%, #6c63ff 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                    }}>Get In Touch</h1>
                    <p className="fade-up" style={{
                        animationDelay: '80ms',
                        color: 'var(--text-secondary)',
                        fontSize: '1.05rem',
                        lineHeight: 1.7,
                        margin: '0 auto',
                    }}>
                        Have a tool to suggest, found a bug, or just want to say hi?
                        We&apos;d love to hear from you.
                    </p>
                </div>

                {/* Contact Form — styled using leemunroe/responsive-html-email-template structure */}
                <div className="fade-up liquid-glass" style={{
                    animationDelay: '140ms',
                    borderRadius: 24,
                    padding: '48px 40px',
                }}>
                    <form
                        id="contact-form"
                        action="mailto:contact@vermos.dev"
                        method="get"
                        encType="text/plain"
                        style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
                    >
                        {/* Name */}
                        <div>
                            <label htmlFor="contact-name" style={{
                                display: 'block',
                                fontFamily: 'SF Pro Display',
                                fontWeight: 600,
                                fontSize: '0.88rem',
                                color: 'var(--text-secondary)',
                                marginBottom: '8px',
                                letterSpacing: '0.02em',
                            }}>Your Name</label>
                            <input
                                id="contact-name"
                                name="name"
                                type="text"
                                placeholder="Ada Lovelace"
                                required
                                style={{
                                    width: '100%',
                                    padding: '13px 18px',
                                    borderRadius: 12,
                                    background: 'rgba(255,255,255,0.05)',
                                    border: '1px solid var(--border)',
                                    color: 'var(--text-primary)',
                                    fontFamily: 'Inter, sans-serif',
                                    fontSize: '0.95rem',
                                    outline: 'none',
                                    transition: 'border-color 0.2s, box-shadow 0.2s',
                                    boxSizing: 'border-box',
                                }}
                                onFocus={e => {
                                    e.target.style.borderColor = 'rgba(108,99,255,0.5)';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(108,99,255,0.10)';
                                }}
                                onBlur={e => {
                                    e.target.style.borderColor = 'var(--border)';
                                    e.target.style.boxShadow = 'none';
                                }}
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label htmlFor="contact-email" style={{
                                display: 'block',
                                fontFamily: 'SF Pro Display',
                                fontWeight: 600,
                                fontSize: '0.88rem',
                                color: 'var(--text-secondary)',
                                marginBottom: '8px',
                                letterSpacing: '0.02em',
                            }}>Email Address</label>
                            <input
                                id="contact-email"
                                name="email"
                                type="email"
                                placeholder="ada@example.com"
                                required
                                style={{
                                    width: '100%',
                                    padding: '13px 18px',
                                    borderRadius: 12,
                                    background: 'rgba(255,255,255,0.05)',
                                    border: '1px solid var(--border)',
                                    color: 'var(--text-primary)',
                                    fontFamily: 'Inter, sans-serif',
                                    fontSize: '0.95rem',
                                    outline: 'none',
                                    transition: 'border-color 0.2s, box-shadow 0.2s',
                                    boxSizing: 'border-box',
                                }}
                                onFocus={e => {
                                    e.target.style.borderColor = 'rgba(108,99,255,0.5)';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(108,99,255,0.10)';
                                }}
                                onBlur={e => {
                                    e.target.style.borderColor = 'var(--border)';
                                    e.target.style.boxShadow = 'none';
                                }}
                            />
                        </div>

                        {/* Subject */}
                        <div>
                            <label htmlFor="contact-subject" style={{
                                display: 'block',
                                fontFamily: 'SF Pro Display',
                                fontWeight: 600,
                                fontSize: '0.88rem',
                                color: 'var(--text-secondary)',
                                marginBottom: '8px',
                                letterSpacing: '0.02em',
                            }}>Subject</label>
                            <select
                                id="contact-subject"
                                name="subject"
                                style={{
                                    width: '100%',
                                    padding: '13px 18px',
                                    borderRadius: 12,
                                    background: 'rgba(255,255,255,0.05)',
                                    border: '1px solid var(--border)',
                                    color: 'var(--text-primary)',
                                    fontFamily: 'Inter, sans-serif',
                                    fontSize: '0.95rem',
                                    outline: 'none',
                                    cursor: 'pointer',
                                    boxSizing: 'border-box',
                                    appearance: 'none',
                                }}
                            >
                                <option value="suggest" style={{ background: '#0f1018' }}>🔧 Suggest a Tool</option>
                                <option value="bug" style={{ background: '#0f1018' }}>🐛 Report a Bug</option>
                                <option value="feedback" style={{ background: '#0f1018' }}>💬 General Feedback</option>
                                <option value="collab" style={{ background: '#0f1018' }}>🤝 Collaboration</option>
                            </select>
                        </div>

                        {/* Message */}
                        <div>
                            <label htmlFor="contact-message" style={{
                                display: 'block',
                                fontFamily: 'SF Pro Display',
                                fontWeight: 600,
                                fontSize: '0.88rem',
                                color: 'var(--text-secondary)',
                                marginBottom: '8px',
                                letterSpacing: '0.02em',
                            }}>Message</label>
                            <textarea
                                id="contact-message"
                                name="body"
                                placeholder="Tell us about the tool, or what's on your mind…"
                                required
                                rows={5}
                                style={{
                                    width: '100%',
                                    padding: '13px 18px',
                                    borderRadius: 12,
                                    background: 'rgba(255,255,255,0.05)',
                                    border: '1px solid var(--border)',
                                    color: 'var(--text-primary)',
                                    fontFamily: 'Inter, sans-serif',
                                    fontSize: '0.95rem',
                                    outline: 'none',
                                    resize: 'vertical',
                                    minHeight: 130,
                                    transition: 'border-color 0.2s, box-shadow 0.2s',
                                    boxSizing: 'border-box',
                                }}
                                onFocus={e => {
                                    e.target.style.borderColor = 'rgba(108,99,255,0.5)';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(108,99,255,0.10)';
                                }}
                                onBlur={e => {
                                    e.target.style.borderColor = 'var(--border)';
                                    e.target.style.boxShadow = 'none';
                                }}
                            />
                        </div>

                        {/* Submit */}
                        <button
                            id="contact-submit-btn"
                            type="submit"
                            className="btn-liquid"
                            style={{ width: '100%', justifyContent: 'center', padding: '14px 24px', fontSize: '0.95rem' }}
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="22" y1="2" x2="11" y2="13" />
                                <polygon points="22 2 15 22 11 13 2 9 22 2" />
                            </svg>
                            Send Message
                        </button>
                    </form>
                </div>

                {/* Alternative contact */}
                <div className="fade-up" style={{
                    animationDelay: '200ms',
                    marginTop: '32px',
                    textAlign: 'center',
                    color: 'var(--text-muted)',
                    fontSize: '0.88rem',
                }}>
                    Prefer email directly?{' '}
                    <a href="mailto:contact@vermos.dev" style={{ color: 'var(--accent-2)', textDecoration: 'none' }}>
                        contact@vermos.dev
                    </a>
                </div>

            </main>
            <Footer />
        </>
    );
}
