'use client';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { label: 'Instagram', href: 'https://instagram.com/aromacafe.id' },
        { label: 'TikTok', href: 'https://tiktok.com/@aromacafe' },
        { label: 'Twitter/X', href: 'https://x.com/aromacafe' },
    ];

    const footerLinks = [
        { label: 'Menu', href: '#menu' },
        { label: 'About', href: '#about' },
        { label: 'Gallery', href: '#gallery' },
        { label: 'Careers', href: '#' },
        { label: 'Press', href: '#' },
    ];

    const handleScroll = (href: string) => {
        if (href === '#') return;
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <footer
            style={{
                backgroundColor: 'var(--color-espresso)',
                color: 'var(--color-beige)',
                padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 6vw, 6rem) 2rem',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Background texture */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: 0.05,
                    backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
                    backgroundSize: '200px',
                    pointerEvents: 'none',
                }}
            />

            <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
                {/* Top section */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                        gap: '3.5rem',
                        paddingBottom: '4rem',
                        borderBottom: '1px solid rgba(201, 185, 154, 0.12)',
                        marginBottom: '2.5rem',
                    }}
                >
                    {/* Brand */}
                    <div>
                        <button
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            style={{
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                fontFamily: "'Cormorant Garamond', Georgia, serif",
                                fontSize: '2rem',
                                fontWeight: 600,
                                letterSpacing: '0.12em',
                                color: '#FAF8F4',
                                display: 'block',
                                marginBottom: '1.25rem',
                                padding: 0,
                            }}
                        >
                            AROMA
                        </button>
                        <p
                            style={{
                                fontFamily: "'DM Sans', system-ui, sans-serif",
                                fontSize: '0.875rem',
                                fontWeight: 300,
                                lineHeight: '1.75',
                                color: 'rgba(232, 224, 208, 0.65)',
                                maxWidth: '260px',
                                marginBottom: '2rem',
                            }}
                        >
                            A modern artisan cafe crafting exceptional coffee experiences since 2019, in the heart of Jakarta.
                        </p>
                        {/* Social Links */}
                        <div style={{ display: 'flex', gap: '1.25rem' }}>
                            {socialLinks.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={s.label}
                                    style={{
                                        fontFamily: "'DM Sans', system-ui, sans-serif",
                                        fontSize: '0.7rem',
                                        fontWeight: 300,
                                        letterSpacing: '0.1em',
                                        textTransform: 'uppercase',
                                        color: 'rgba(232, 224, 208, 0.55)',
                                        textDecoration: 'none',
                                        transition: 'color 0.3s ease',
                                    }}
                                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-warm-tan)')}
                                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(232, 224, 208, 0.55)')}
                                >
                                    {s.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4
                            style={{
                                fontFamily: "'DM Sans', system-ui, sans-serif",
                                fontSize: '0.7rem',
                                fontWeight: 400,
                                letterSpacing: '0.22em',
                                textTransform: 'uppercase',
                                color: 'var(--color-warm-tan)',
                                marginBottom: '1.5rem',
                            }}
                        >
                            Quick Links
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                            {footerLinks.map((link) => (
                                <button
                                    key={link.label}
                                    onClick={() => handleScroll(link.href)}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        cursor: 'pointer',
                                        fontFamily: "'DM Sans', system-ui, sans-serif",
                                        fontSize: '0.9rem',
                                        fontWeight: 300,
                                        color: 'rgba(232, 224, 208, 0.65)',
                                        textAlign: 'left',
                                        padding: 0,
                                        transition: 'color 0.25s ease, transform 0.25s ease',
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.color = '#FAF8F4';
                                        e.currentTarget.style.transform = 'translateX(4px)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.color = 'rgba(232, 224, 208, 0.65)';
                                        e.currentTarget.style.transform = 'translateX(0)';
                                    }}
                                >
                                    {link.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4
                            style={{
                                fontFamily: "'DM Sans', system-ui, sans-serif",
                                fontSize: '0.7rem',
                                fontWeight: 400,
                                letterSpacing: '0.22em',
                                textTransform: 'uppercase',
                                color: 'var(--color-warm-tan)',
                                marginBottom: '1.5rem',
                            }}
                        >
                            Stay in the Loop
                        </h4>
                        <p
                            style={{
                                fontFamily: "'DM Sans', system-ui, sans-serif",
                                fontSize: '0.875rem',
                                fontWeight: 300,
                                lineHeight: '1.7',
                                color: 'rgba(232, 224, 208, 0.6)',
                                marginBottom: '1.25rem',
                            }}
                        >
                            Monthly updates on new menus, events, and coffee culture.
                        </p>
                        <form
                            onSubmit={(e) => e.preventDefault()}
                            style={{ display: 'flex', gap: '0', overflow: 'hidden', borderRadius: '2px' }}
                        >
                            <input
                                id="footer-newsletter-email"
                                type="email"
                                placeholder="your@email.com"
                                style={{
                                    flex: 1,
                                    padding: '0.85rem 1.1rem',
                                    background: 'rgba(255,255,255,0.06)',
                                    border: '1px solid rgba(201, 185, 154, 0.18)',
                                    borderRight: 'none',
                                    color: '#FAF8F4',
                                    fontFamily: "'DM Sans', system-ui, sans-serif",
                                    fontSize: '0.85rem',
                                    fontWeight: 300,
                                    outline: 'none',
                                    borderRadius: '2px 0 0 2px',
                                }}
                            />
                            <button
                                type="submit"
                                id="footer-newsletter-submit"
                                style={{
                                    padding: '0.85rem 1.25rem',
                                    background: 'var(--color-accent)',
                                    border: 'none',
                                    color: '#FAF8F4',
                                    fontFamily: "'DM Sans', system-ui, sans-serif",
                                    fontSize: '0.72rem',
                                    fontWeight: 400,
                                    letterSpacing: '0.1em',
                                    textTransform: 'uppercase',
                                    cursor: 'pointer',
                                    transition: 'background 0.3s ease',
                                    borderRadius: '0 2px 2px 0',
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-coffee-light)')}
                                onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--color-accent)')}
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div
                    style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '1rem',
                    }}
                >
                    <p
                        style={{
                            fontFamily: "'DM Sans', system-ui, sans-serif",
                            fontSize: '0.75rem',
                            fontWeight: 300,
                            color: 'rgba(232, 224, 208, 0.4)',
                            letterSpacing: '0.05em',
                        }}
                    >
                        © {currentYear} Aroma Cafe. All rights reserved.
                    </p>
                    <div style={{ display: 'flex', gap: '2rem' }}>
                        {['Privacy Policy', 'Terms of Service'].map((item) => (
                            <a
                                key={item}
                                href="#"
                                style={{
                                    fontFamily: "'DM Sans', system-ui, sans-serif",
                                    fontSize: '0.72rem',
                                    fontWeight: 300,
                                    color: 'rgba(232, 224, 208, 0.4)',
                                    textDecoration: 'none',
                                    transition: 'color 0.2s ease',
                                    letterSpacing: '0.05em',
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(232, 224, 208, 0.7)')}
                                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(232, 224, 208, 0.4)')}
                            >
                                {item}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
