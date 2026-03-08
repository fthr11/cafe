'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function AboutSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const leftRef = useRef<HTMLDivElement>(null);
    const rightRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        if (leftRef.current) {
                            leftRef.current.style.opacity = '1';
                            leftRef.current.style.transform = 'translateX(0)';
                        }
                        setTimeout(() => {
                            if (rightRef.current) {
                                rightRef.current.style.opacity = '1';
                                rightRef.current.style.transform = 'translateX(0)';
                            }
                        }, 200);
                    }
                });
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="about"
            style={{
                backgroundColor: 'var(--color-cream)',
                padding: 'clamp(5rem, 10vw, 10rem) clamp(1.5rem, 6vw, 6rem)',
            }}
        >
            <div
                style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: 'clamp(3rem, 6vw, 7rem)',
                    alignItems: 'center',
                }}
            >
                {/* Left: Text */}
                <div
                    ref={leftRef}
                    style={{
                        opacity: 0,
                        transform: 'translateX(-30px)',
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
                            color: 'var(--color-coffee-light)',
                            marginBottom: '1.75rem',
                        }}
                    >
                        <span style={{ width: '25px', height: '1px', background: 'var(--color-coffee-light)', display: 'inline-block' }} />
                        Our Story
                    </span>

                    <h2
                        style={{
                            fontFamily: "'Cormorant Garamond', Georgia, serif",
                            fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
                            fontWeight: 400,
                            lineHeight: '1.1',
                            color: 'var(--color-espresso)',
                            marginBottom: '1.75rem',
                            letterSpacing: '-0.01em',
                        }}
                    >
                        Crafted with
                        <br />
                        <em style={{ fontStyle: 'italic', fontWeight: 300 }}>Passion &amp; Purpose</em>
                    </h2>

                    <p
                        style={{
                            fontFamily: "'DM Sans', system-ui, sans-serif",
                            fontSize: '1rem',
                            fontWeight: 300,
                            lineHeight: '1.85',
                            color: 'var(--color-coffee)',
                            marginBottom: '1.25rem',
                            maxWidth: '480px',
                        }}
                    >
                        Born from a love of exceptional coffee and meaningful spaces, Aroma was founded in 2019 with a simple philosophy: every detail matters. From the origin of our beans to the warmth of our welcome.
                    </p>
                    <p
                        style={{
                            fontFamily: "'DM Sans', system-ui, sans-serif",
                            fontSize: '1rem',
                            fontWeight: 300,
                            lineHeight: '1.85',
                            color: 'var(--color-coffee)',
                            marginBottom: '2.5rem',
                            maxWidth: '480px',
                        }}
                    >
                        We source single-origin beans from sustainable farms in Ethiopia, Colombia, and Indonesia, roasted to perfection by our dedicated team of artisans.
                    </p>

                    {/* Stats */}
                    <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap' }}>
                        {[
                            { num: '5+', label: 'Years of Excellence' },
                            { num: '30+', label: 'Coffee Origins' },
                            { num: '200+', label: 'Daily Happy Guests' },
                        ].map((stat) => (
                            <div key={stat.label}>
                                <p
                                    style={{
                                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                                        fontSize: '2.4rem',
                                        fontWeight: 500,
                                        color: 'var(--color-coffee)',
                                        lineHeight: '1',
                                        marginBottom: '0.3rem',
                                    }}
                                >
                                    {stat.num}
                                </p>
                                <p
                                    style={{
                                        fontFamily: "'DM Sans', system-ui, sans-serif",
                                        fontSize: '0.72rem',
                                        fontWeight: 300,
                                        letterSpacing: '0.1em',
                                        textTransform: 'uppercase',
                                        color: 'var(--color-coffee-light)',
                                    }}
                                >
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: Image */}
                <div
                    ref={rightRef}
                    style={{
                        opacity: 0,
                        transform: 'translateX(30px)',
                        transition: 'all 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
                        position: 'relative',
                    }}
                >
                    <div
                        style={{
                            position: 'relative',
                            aspectRatio: '4/5',
                            borderRadius: '4px',
                            overflow: 'hidden',
                        }}
                        className="img-zoom-container"
                    >
                        <Image
                            src="/cafe-about.jpg"
                            alt="Our barista crafting a perfect pour-over coffee"
                            fill
                            style={{ objectFit: 'cover', objectPosition: 'center' }}
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </div>

                    {/* Floating badge */}
                    <div
                        style={{
                            position: 'absolute',
                            bottom: '-1.5rem',
                            left: '-1.5rem',
                            backgroundColor: 'var(--color-coffee-dark)',
                            color: '#FAF8F4',
                            padding: '1.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.3rem',
                            borderRadius: '2px',
                            zIndex: 10,
                        }}
                    >
                        <span
                            style={{
                                fontFamily: "'Cormorant Garamond', Georgia, serif",
                                fontSize: '1.8rem',
                                fontWeight: 500,
                                lineHeight: '1',
                            }}
                        >
                            100%
                        </span>
                        <span
                            style={{
                                fontFamily: "'DM Sans', system-ui, sans-serif",
                                fontSize: '0.65rem',
                                fontWeight: 300,
                                letterSpacing: '0.12em',
                                textTransform: 'uppercase',
                                opacity: 0.75,
                            }}
                        >
                            Specialty Grade
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
