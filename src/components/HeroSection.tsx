'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function HeroSection() {
    const heroRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Parallax on scroll
        const handleScroll = () => {
            if (!heroRef.current) return;
            const scrollY = window.scrollY;
            const img = heroRef.current.querySelector('.hero-img') as HTMLElement;
            if (img) {
                img.style.transform = `translateY(${scrollY * 0.35}px)`;
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        // Fade-in animation
        const timeout = setTimeout(() => {
            if (contentRef.current) {
                contentRef.current.style.opacity = '1';
                contentRef.current.style.transform = 'translateY(0)';
            }
        }, 100);
        return () => clearTimeout(timeout);
    }, []);

    const handleScroll = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section
            ref={heroRef}
            id="hero"
            style={{
                position: 'relative',
                height: '100vh',
                minHeight: '700px',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            {/* Background Image with parallax */}
            <div
                className="hero-img"
                style={{
                    position: 'absolute',
                    inset: '-15% 0',
                    zIndex: 0,
                }}
            >
                <Image
                    src="/cafe-hero.jpg"
                    alt="Aroma Cafe interior — warm, modern, cozy atmosphere"
                    fill
                    priority
                    style={{
                        objectFit: 'cover',
                        objectPosition: 'center 30%',
                    }}
                    sizes="100vw"
                />
            </div>

            {/* Gradient Overlay */}
            <div
                ref={overlayRef}
                style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                        'linear-gradient(to bottom, rgba(28,16,9,0.3) 0%, rgba(28,16,9,0.55) 50%, rgba(28,16,9,0.75) 100%)',
                    zIndex: 1,
                }}
            />

            {/* Noise texture */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: 0.04,
                    backgroundImage:
                        'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
                    backgroundSize: '200px',
                    zIndex: 2,
                    pointerEvents: 'none',
                }}
            />

            {/* Content */}
            <div
                ref={contentRef}
                style={{
                    position: 'relative',
                    zIndex: 3,
                    textAlign: 'center',
                    padding: '0 1.5rem',
                    maxWidth: '900px',
                    opacity: 0,
                    transform: 'translateY(30px)',
                    transition: 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
            >
                {/* Eyebrow */}
                <p
                    style={{
                        fontFamily: "'DM Sans', system-ui, sans-serif",
                        fontSize: '0.72rem',
                        fontWeight: 300,
                        letterSpacing: '0.3em',
                        textTransform: 'uppercase',
                        color: 'rgba(250, 248, 244, 0.7)',
                        marginBottom: '1.8rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '1rem',
                    }}
                >
                    <span style={{ width: '30px', height: '1px', background: 'rgba(250,248,244,0.5)', display: 'inline-block' }} />
                    Artisan Coffee · Est. 2019
                    <span style={{ width: '30px', height: '1px', background: 'rgba(250,248,244,0.5)', display: 'inline-block' }} />
                </p>

                {/* Main Headline */}
                <h1
                    style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontSize: 'clamp(3.5rem, 10vw, 7.5rem)',
                        fontWeight: 300,
                        letterSpacing: '-0.01em',
                        lineHeight: '1.0',
                        color: '#FAF8F4',
                        marginBottom: '1.5rem',
                    }}
                >
                    Where Every Sip
                    <br />
                    <em style={{ fontStyle: 'italic', fontWeight: 400 }}>Tells a Story</em>
                </h1>

                {/* Subheadline */}
                <p
                    style={{
                        fontFamily: "'DM Sans', system-ui, sans-serif",
                        fontSize: 'clamp(0.9rem, 1.8vw, 1.05rem)',
                        fontWeight: 300,
                        letterSpacing: '0.02em',
                        color: 'rgba(250, 248, 244, 0.75)',
                        maxWidth: '480px',
                        margin: '0 auto 2.8rem',
                        lineHeight: '1.7',
                    }}
                >
                    Premium single-origin coffees, artisan pastries, and a space crafted for moments of calm and connection.
                </p>

                {/* CTAs */}
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button
                        id="hero-cta-visit"
                        onClick={() => handleScroll('location')}
                        style={{
                            background: '#FAF8F4',
                            border: '1px solid #FAF8F4',
                            color: 'var(--color-espresso)',
                            padding: '1rem 2.5rem',
                            fontFamily: "'DM Sans', system-ui, sans-serif",
                            fontSize: '0.78rem',
                            fontWeight: 400,
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            cursor: 'pointer',
                            borderRadius: '2px',
                            transition: 'all 0.3s ease',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.color = '#FAF8F4';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = '#FAF8F4';
                            e.currentTarget.style.color = 'var(--color-espresso)';
                        }}
                    >
                        Visit Our Cafe
                    </button>
                    <button
                        id="hero-cta-menu"
                        onClick={() => handleScroll('menu')}
                        style={{
                            background: 'transparent',
                            border: '1px solid rgba(250, 248, 244, 0.5)',
                            color: '#FAF8F4',
                            padding: '1rem 2.5rem',
                            fontFamily: "'DM Sans', system-ui, sans-serif",
                            fontSize: '0.78rem',
                            fontWeight: 400,
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            cursor: 'pointer',
                            borderRadius: '2px',
                            backdropFilter: 'blur(8px)',
                            backgroundColor: 'rgba(250, 248, 244, 0.08)',
                            transition: 'all 0.3s ease',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = 'rgba(250, 248, 244, 0.18)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'rgba(250, 248, 244, 0.08)';
                        }}
                    >
                        Explore Menu
                    </button>
                </div>
            </div>

            {/* Scroll indicator */}
            <div
                style={{
                    position: 'absolute',
                    bottom: '2.5rem',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    zIndex: 3,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.5rem',
                    opacity: 0.6,
                }}
            >
                <span
                    style={{
                        fontFamily: "'DM Sans', system-ui, sans-serif",
                        fontSize: '0.65rem',
                        letterSpacing: '0.25em',
                        textTransform: 'uppercase',
                        color: '#FAF8F4',
                    }}
                >
                    Scroll
                </span>
                <div
                    style={{
                        width: '1px',
                        height: '50px',
                        background: 'linear-gradient(to bottom, rgba(250,248,244,0.8), transparent)',
                        animation: 'scrollLine 2s ease-in-out infinite',
                    }}
                />
                <style>{`
          @keyframes scrollLine {
            0% { transform: scaleY(0); transform-origin: top; }
            50% { transform: scaleY(1); transform-origin: top; }
            51% { transform: scaleY(1); transform-origin: bottom; }
            100% { transform: scaleY(0); transform-origin: bottom; }
          }
        `}</style>
            </div>
        </section>
    );
}
