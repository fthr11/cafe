'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

const features = [
    {
        icon: '✦',
        title: 'Morning Rituals',
        desc: 'Start your day with the perfect brew. We open early to greet the sunrise with you.',
    },
    {
        icon: '◈',
        title: 'Work-Friendly',
        desc: 'High-speed Wi-Fi, power outlets, and dedicated quiet zones designed for focus.',
    },
    {
        icon: '⬡',
        title: 'Events & Tastings',
        desc: 'Monthly cupping sessions, brewing workshops, and exclusive members-only evenings.',
    },
];

export default function ExperienceSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const leftRef = useRef<HTMLDivElement>(null);
    const rightRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        if (rightRef.current) {
                            rightRef.current.style.opacity = '1';
                            rightRef.current.style.transform = 'translateY(0)';
                        }
                        setTimeout(() => {
                            if (leftRef.current) {
                                leftRef.current.style.opacity = '1';
                                leftRef.current.style.transform = 'translateY(0)';
                            }
                        }, 150);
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
            id="experience"
            style={{
                backgroundColor: 'var(--color-coffee-dark)',
                padding: 'clamp(5rem, 10vw, 10rem) clamp(1.5rem, 6vw, 6rem)',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Subtle background texture */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: 0.06,
                    backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
                    backgroundSize: '200px',
                    pointerEvents: 'none',
                }}
            />

            <div
                style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: 'clamp(3rem, 6vw, 7rem)',
                    alignItems: 'center',
                    position: 'relative',
                    zIndex: 2,
                }}
            >
                {/* Left: Image */}
                <div
                    ref={rightRef}
                    style={{
                        opacity: 0,
                        transform: 'translateY(30px)',
                        transition: 'all 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
                        position: 'relative',
                    }}
                >
                    <div
                        style={{
                            position: 'relative',
                            aspectRatio: '3/4',
                            borderRadius: '4px',
                            overflow: 'hidden',
                        }}
                        className="img-zoom-container"
                    >
                        <Image
                            src="/cafe-gallery2.jpg"
                            alt="Aroma cafe atmosphere — cozy and premium"
                            fill
                            style={{ objectFit: 'cover', opacity: 0.9 }}
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        {/* Overlay tint */}
                        <div
                            style={{
                                position: 'absolute',
                                inset: 0,
                                background: 'linear-gradient(135deg, rgba(61, 43, 31, 0.35), transparent)',
                            }}
                        />
                    </div>

                    {/* Floating tag */}
                    <div
                        style={{
                            position: 'absolute',
                            top: '2rem',
                            right: '-1.5rem',
                            backgroundColor: 'var(--color-accent)',
                            color: '#FAF8F4',
                            padding: '1.25rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.2rem',
                            borderRadius: '2px',
                            zIndex: 10,
                        }}
                    >
                        <span
                            style={{
                                fontFamily: "'Cormorant Garamond', Georgia, serif",
                                fontSize: '1.5rem',
                                fontWeight: 500,
                                lineHeight: '1',
                            }}
                        >
                            ★ 4.9
                        </span>
                        <span
                            style={{
                                fontFamily: "'DM Sans', system-ui, sans-serif",
                                fontSize: '0.62rem',
                                fontWeight: 300,
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                                opacity: 0.85,
                            }}
                        >
                            Guest Rating
                        </span>
                    </div>
                </div>

                {/* Right: Content */}
                <div
                    ref={leftRef}
                    style={{
                        opacity: 0,
                        transform: 'translateY(30px)',
                        transition: 'all 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                >
                    <span
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            fontFamily: "'DM Sans', system-ui, sans-serif",
                            fontSize: '0.7rem',
                            fontWeight: 300,
                            letterSpacing: '0.25em',
                            textTransform: 'uppercase',
                            color: 'var(--color-warm-tan)',
                            marginBottom: '1.75rem',
                        }}
                    >
                        <span style={{ width: '25px', height: '1px', background: 'var(--color-warm-tan)', display: 'inline-block' }} />
                        The Experience
                    </span>

                    <h2
                        style={{
                            fontFamily: "'Cormorant Garamond', Georgia, serif",
                            fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
                            fontWeight: 400,
                            lineHeight: '1.1',
                            color: '#FAF8F4',
                            marginBottom: '1.5rem',
                            letterSpacing: '-0.01em',
                        }}
                    >
                        More Than
                        <br />
                        <em style={{ fontStyle: 'italic', fontWeight: 300 }}>Just Coffee</em>
                    </h2>

                    <p
                        style={{
                            fontFamily: "'DM Sans', system-ui, sans-serif",
                            fontSize: '1rem',
                            fontWeight: 300,
                            lineHeight: '1.85',
                            color: 'var(--color-beige)',
                            marginBottom: '3rem',
                            maxWidth: '440px',
                        }}
                    >
                        Aroma is a sanctuary. A deliberate pause in your day where the aroma of freshly ground coffee mingles with the gentle hum of ideas and the warmth of community.
                    </p>

                    {/* Features */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        {features.map((feat) => (
                            <div
                                key={feat.title}
                                style={{
                                    display: 'flex',
                                    gap: '1.5rem',
                                    alignItems: 'flex-start',
                                }}
                            >
                                <span
                                    style={{
                                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                                        fontSize: '1.4rem',
                                        color: 'var(--color-accent)',
                                        lineHeight: '1',
                                        marginTop: '0.2rem',
                                        flexShrink: 0,
                                    }}
                                >
                                    {feat.icon}
                                </span>
                                <div>
                                    <h3
                                        style={{
                                            fontFamily: "'DM Sans', system-ui, sans-serif",
                                            fontSize: '0.85rem',
                                            fontWeight: 400,
                                            letterSpacing: '0.08em',
                                            textTransform: 'uppercase',
                                            color: '#FAF8F4',
                                            marginBottom: '0.4rem',
                                        }}
                                    >
                                        {feat.title}
                                    </h3>
                                    <p
                                        style={{
                                            fontFamily: "'DM Sans', system-ui, sans-serif",
                                            fontSize: '0.875rem',
                                            fontWeight: 300,
                                            lineHeight: '1.65',
                                            color: 'var(--color-beige)',
                                            opacity: 0.8,
                                        }}
                                    >
                                        {feat.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
