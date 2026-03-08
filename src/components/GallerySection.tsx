'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

const galleryItems = [
    { id: 1, src: '/cafe-hero.jpg', alt: 'Aroma cafe interior ambiance', span: 'wide' },
    { id: 2, src: '/cafe-about.jpg', alt: 'Expert barista at work', span: 'normal' },
    { id: 3, src: '/cafe-gallery1.jpg', alt: 'Specialty coffee brewing tools', span: 'normal' },
    { id: 4, src: '/cafe-gallery3.jpg', alt: 'Elegant artisan desserts', span: 'normal' },
    { id: 5, src: '/cafe-gallery2.jpg', alt: 'Cozy cafe seating area', span: 'wide' },
    { id: 6, src: '/cafe-menu.jpg', alt: 'Our signature pour over coffee', span: 'normal' },
];

export default function GallerySection() {
    const sectionRef = useRef<HTMLElement>(null);
    const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = itemsRef.current.indexOf(entry.target as HTMLDivElement);
                        setTimeout(() => {
                            (entry.target as HTMLDivElement).style.opacity = '1';
                            (entry.target as HTMLDivElement).style.transform = 'scale(1)';
                        }, index * 80);
                    }
                });
            },
            { threshold: 0.08 }
        );

        itemsRef.current.forEach((item) => {
            if (item) observer.observe(item);
        });
        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="gallery"
            style={{
                backgroundColor: 'var(--color-cream)',
                padding: 'clamp(5rem, 10vw, 10rem) clamp(1.5rem, 6vw, 6rem)',
            }}
        >
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                {/* Header */}
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '1.5rem',
                        marginBottom: 'clamp(2.5rem, 5vw, 4rem)',
                    }}
                >
                    <div>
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
                                marginBottom: '1.25rem',
                            }}
                        >
                            <span style={{ width: '25px', height: '1px', background: 'var(--color-coffee-light)', display: 'inline-block' }} />
                            Visual Stories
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
                            Through the
                            <br />
                            <em style={{ fontStyle: 'italic', fontWeight: 300 }}>Lens of Aroma</em>
                        </h2>
                    </div>
                    <p
                        style={{
                            fontFamily: "'DM Sans', system-ui, sans-serif",
                            fontSize: '0.9rem',
                            fontWeight: 300,
                            lineHeight: '1.75',
                            color: 'var(--color-coffee-light)',
                            maxWidth: '280px',
                        }}
                    >
                        Every corner of our space is thoughtfully designed to inspire and delight.
                    </p>
                </div>

                {/* Gallery Grid */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gridAutoRows: '280px',
                        gap: '1rem',
                    }}
                    className="gallery-grid"
                >
                    {galleryItems.map((item, i) => (
                        <div
                            key={item.id}
                            ref={(el) => { itemsRef.current[i] = el; }}
                            className="img-zoom-container"
                            style={{
                                opacity: 0,
                                transform: 'scale(0.97)',
                                transition: 'opacity 0.7s ease, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
                                gridColumn: item.span === 'wide' ? 'span 2' : 'span 1',
                                position: 'relative',
                                borderRadius: '4px',
                                overflow: 'hidden',
                                cursor: 'pointer',
                            }}
                        >
                            <Image
                                src={item.src}
                                alt={item.alt}
                                fill
                                style={{ objectFit: 'cover', transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)' }}
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
                            />
                            {/* Hover overlay */}
                            <div
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: 'linear-gradient(to top, rgba(28,16,9,0.6), transparent 60%)',
                                    opacity: 0,
                                    transition: 'opacity 0.4s ease',
                                    display: 'flex',
                                    alignItems: 'flex-end',
                                    padding: '1.5rem',
                                    zIndex: 2,
                                }}
                                className="gallery-overlay"
                            >
                                <p
                                    style={{
                                        fontFamily: "'DM Sans', system-ui, sans-serif",
                                        fontSize: '0.75rem',
                                        fontWeight: 300,
                                        letterSpacing: '0.12em',
                                        textTransform: 'uppercase',
                                        color: '#FAF8F4',
                                    }}
                                >
                                    {item.alt}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx global>{`
        .gallery-grid > div:hover .gallery-overlay {
          opacity: 1 !important;
        }
        @media (max-width: 768px) {
          .gallery-grid {
            grid-template-columns: 1fr 1fr !important;
            grid-auto-rows: 200px !important;
          }
          .gallery-grid > div[style*="span 2"] {
            grid-column: span 2 !important;
          }
        }
        @media (max-width: 500px) {
          .gallery-grid {
            grid-template-columns: 1fr !important;
            grid-auto-rows: 240px !important;
          }
          .gallery-grid > div[style*="span 2"] {
            grid-column: span 1 !important;
          }
        }
      `}</style>
        </section>
    );
}
