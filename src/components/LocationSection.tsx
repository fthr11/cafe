'use client';

import { useEffect, useRef } from 'react';

const hours = [
    { day: 'Monday – Friday', time: '07:00 – 22:00' },
    { day: 'Saturday', time: '08:00 – 23:00' },
    { day: 'Sunday', time: '08:00 – 21:00' },
];

export default function LocationSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const mapRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        if (contentRef.current) {
                            contentRef.current.style.opacity = '1';
                            contentRef.current.style.transform = 'translateY(0)';
                        }
                        setTimeout(() => {
                            if (mapRef.current) {
                                mapRef.current.style.opacity = '1';
                                mapRef.current.style.transform = 'translateY(0)';
                            }
                        }, 200);
                    }
                });
            },
            { threshold: 0.15 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="location"
            style={{
                backgroundColor: 'var(--color-off-white)',
                padding: 'clamp(5rem, 10vw, 10rem) clamp(1.5rem, 6vw, 6rem)',
            }}
        >
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                {/* Header */}
                <div style={{ marginBottom: 'clamp(3rem, 5vw, 5rem)', textAlign: 'center' }}>
                    <span
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            fontFamily: "'DM Sans', system-ui, sans-serif",
                            fontSize: '0.7rem',
                            fontWeight: 300,
                            letterSpacing: '0.25em',
                            textTransform: 'uppercase',
                            color: 'var(--color-coffee-light)',
                            marginBottom: '1.25rem',
                        }}
                    >
                        <span style={{ width: '25px', height: '1px', background: 'var(--color-coffee-light)', display: 'inline-block' }} />
                        Find Us
                        <span style={{ width: '25px', height: '1px', background: 'var(--color-coffee-light)', display: 'inline-block' }} />
                    </span>
                    <h2
                        style={{
                            fontFamily: "'Cormorant Garamond', Georgia, serif",
                            fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
                            fontWeight: 400,
                            lineHeight: '1.1',
                            color: 'var(--color-espresso)',
                            letterSpacing: '-0.01em',
                        }}
                    >
                        Come Visit Us
                        <br />
                        <em style={{ fontStyle: 'italic', fontWeight: 300 }}>We&apos;d Love to See You</em>
                    </h2>
                </div>

                {/* Content Grid */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '3rem',
                        alignItems: 'start',
                    }}
                >
                    {/* Info Panels */}
                    <div
                        ref={contentRef}
                        style={{
                            opacity: 0,
                            transform: 'translateY(25px)',
                            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '2.5rem',
                        }}
                    >
                        {/* Address */}
                        <div>
                            <h3
                                style={{
                                    fontFamily: "'DM Sans', system-ui, sans-serif",
                                    fontSize: '0.7rem',
                                    fontWeight: 400,
                                    letterSpacing: '0.2em',
                                    textTransform: 'uppercase',
                                    color: 'var(--color-coffee-light)',
                                    marginBottom: '0.9rem',
                                }}
                            >
                                Address
                            </h3>
                            <p
                                style={{
                                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                                    fontSize: '1.5rem',
                                    fontWeight: 400,
                                    lineHeight: '1.4',
                                    color: 'var(--color-espresso)',
                                }}
                            >
                                Jl. Sudirman No. 12, Karet Tengsin
                                <br />
                                Jakarta Pusat, DKI Jakarta 10220
                            </p>
                        </div>

                        {/* Contact */}
                        <div>
                            <h3
                                style={{
                                    fontFamily: "'DM Sans', system-ui, sans-serif",
                                    fontSize: '0.7rem',
                                    fontWeight: 400,
                                    letterSpacing: '0.2em',
                                    textTransform: 'uppercase',
                                    color: 'var(--color-coffee-light)',
                                    marginBottom: '0.9rem',
                                }}
                            >
                                Contact
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <a
                                    href="tel:+628001234567"
                                    style={{
                                        fontFamily: "'DM Sans', system-ui, sans-serif",
                                        fontSize: '1rem',
                                        fontWeight: 300,
                                        color: 'var(--color-coffee)',
                                        textDecoration: 'none',
                                        transition: 'color 0.2s ease',
                                    }}
                                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-coffee-dark)')}
                                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-coffee)')}
                                >
                                    +62 800 1234 567
                                </a>
                                <a
                                    href="mailto:hello@aromacafe.id"
                                    style={{
                                        fontFamily: "'DM Sans', system-ui, sans-serif",
                                        fontSize: '1rem',
                                        fontWeight: 300,
                                        color: 'var(--color-coffee)',
                                        textDecoration: 'none',
                                        transition: 'color 0.2s ease',
                                    }}
                                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-coffee-dark)')}
                                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-coffee)')}
                                >
                                    hello@aromacafe.id
                                </a>
                            </div>
                        </div>

                        {/* Hours */}
                        <div>
                            <h3
                                style={{
                                    fontFamily: "'DM Sans', system-ui, sans-serif",
                                    fontSize: '0.7rem',
                                    fontWeight: 400,
                                    letterSpacing: '0.2em',
                                    textTransform: 'uppercase',
                                    color: 'var(--color-coffee-light)',
                                    marginBottom: '0.9rem',
                                }}
                            >
                                Opening Hours
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                                {hours.map((h) => (
                                    <div
                                        key={h.day}
                                        style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            paddingBottom: '0.6rem',
                                            borderBottom: '1px solid var(--color-beige)',
                                        }}
                                    >
                                        <span
                                            style={{
                                                fontFamily: "'DM Sans', system-ui, sans-serif",
                                                fontSize: '0.875rem',
                                                fontWeight: 300,
                                                color: 'var(--color-coffee)',
                                            }}
                                        >
                                            {h.day}
                                        </span>
                                        <span
                                            style={{
                                                fontFamily: "'Cormorant Garamond', Georgia, serif",
                                                fontSize: '1rem',
                                                fontWeight: 500,
                                                color: 'var(--color-espresso)',
                                            }}
                                        >
                                            {h.time}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* CTA */}
                        <a
                            id="location-directions"
                            href="https://maps.google.com/?q=Jl.+Sudirman+No.+12+Jakarta"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                background: 'var(--color-coffee-dark)',
                                color: '#FAF8F4',
                                padding: '1rem 2rem',
                                fontFamily: "'DM Sans', system-ui, sans-serif",
                                fontSize: '0.78rem',
                                fontWeight: 400,
                                letterSpacing: '0.12em',
                                textTransform: 'uppercase',
                                textDecoration: 'none',
                                borderRadius: '2px',
                                transition: 'all 0.3s ease',
                                width: 'fit-content',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'var(--color-coffee)';
                                e.currentTarget.style.transform = 'translateX(4px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'var(--color-coffee-dark)';
                                e.currentTarget.style.transform = 'translateX(0)';
                            }}
                        >
                            Get Directions →
                        </a>
                    </div>

                    {/* Map */}
                    <div
                        ref={mapRef}
                        style={{
                            opacity: 0,
                            transform: 'translateY(25px)',
                            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                    >
                        <div
                            style={{
                                position: 'relative',
                                width: '100%',
                                aspectRatio: '4/3.2',
                                borderRadius: '4px',
                                overflow: 'hidden',
                                border: '1px solid var(--color-beige)',
                            }}
                        >
                            <iframe
                                title="Aroma Cafe Location — Jl. Sudirman Jakarta"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.252279536637!2d106.81908171476913!3d-6.2074059952498!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e9d5e3c3b5%3A0x95f5c7d7c9a8d6b!2sJl.%20Jend.%20Sudirman%2C%20Karet%20Tengsin%2C%20Tanah%20Abang%2C%20Kota%20Jakarta%20Pusat!5e0!3m2!1sen!2sid!4v1673000000000!5m2!1sen!2sid"
                                width="100%"
                                height="100%"
                                style={{
                                    border: 0,
                                    filter: 'sepia(20%) saturate(0.8) hue-rotate(10deg)',
                                    position: 'absolute',
                                    inset: 0,
                                }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>

                        {/* Open indicator */}
                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.6rem',
                                marginTop: '1rem',
                            }}
                        >
                            <span
                                style={{
                                    width: '8px',
                                    height: '8px',
                                    borderRadius: '50%',
                                    background: '#4CAF50',
                                    display: 'inline-block',
                                    boxShadow: '0 0 0 3px rgba(76, 175, 80, 0.2)',
                                    animation: 'pulse-green 2s infinite',
                                }}
                            />
                            <span
                                style={{
                                    fontFamily: "'DM Sans', system-ui, sans-serif",
                                    fontSize: '0.8rem',
                                    fontWeight: 300,
                                    color: 'var(--color-coffee)',
                                }}
                            >
                                Open now · Closes at 22:00
                            </span>
                            <style>{`
                @keyframes pulse-green {
                  0%, 100% { box-shadow: 0 0 0 3px rgba(76,175,80,0.2); }
                  50% { box-shadow: 0 0 0 6px rgba(76,175,80,0.08); }
                }
              `}</style>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
