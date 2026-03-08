'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

const menuItems = [
    {
        id: 1,
        category: 'Coffee',
        name: 'Signature Latte',
        description: 'Single-origin espresso with steamed oat milk and house-made caramel swirl.',
        price: 'Rp 55.000',
        tag: 'Bestseller',
        image: '/cafe-latte.jpg',
    },
    {
        id: 2,
        category: 'Food',
        name: 'Artisan Toast',
        description: 'Sourdough with seasonal toppings, microgreens, and house-cured citrus butter.',
        price: 'Rp 65.000',
        tag: 'Chef\'s Pick',
        image: '/cafe-food.jpg',
    },
    {
        id: 3,
        category: 'Dessert',
        name: 'Tiramisu Jar',
        description: 'Classic Italian tiramisu layered with espresso-soaked ladyfingers and mascarpone.',
        price: 'Rp 48.000',
        tag: 'House Special',
        image: '/cafe-dessert.jpg',
    },
    {
        id: 4,
        category: 'Beverage',
        name: 'Pour Over',
        description: 'Single-cup hand-brewed filter coffee highlighting the terroir of each origin.',
        price: 'Rp 60.000',
        tag: 'Specialty',
        image: '/cafe-menu.jpg',
    },
];

export default function MenuSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = cardsRef.current.indexOf(entry.target as HTMLDivElement);
                        setTimeout(() => {
                            (entry.target as HTMLDivElement).style.opacity = '1';
                            (entry.target as HTMLDivElement).style.transform = 'translateY(0)';
                        }, index * 120);
                    }
                });
            },
            { threshold: 0.1 }
        );

        cardsRef.current.forEach((card) => {
            if (card) observer.observe(card);
        });
        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="menu"
            style={{
                backgroundColor: 'var(--color-off-white)',
                padding: 'clamp(5rem, 10vw, 10rem) clamp(1.5rem, 6vw, 6rem)',
            }}
        >
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                {/* Section Header */}
                <div style={{ marginBottom: 'clamp(3rem, 6vw, 5rem)', maxWidth: '600px' }}>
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
                            marginBottom: '1.5rem',
                        }}
                    >
                        <span style={{ width: '25px', height: '1px', background: 'var(--color-coffee-light)', display: 'inline-block' }} />
                        Curated Menu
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
                        Favorites Worth
                        <br />
                        <em style={{ fontStyle: 'italic', fontWeight: 300 }}>Savoring</em>
                    </h2>
                </div>

                {/* Cards Grid */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                        gap: '1.5rem',
                    }}
                >
                    {menuItems.map((item, i) => (
                        <div
                            key={item.id}
                            ref={(el) => { cardsRef.current[i] = el; }}
                            style={{
                                opacity: 0,
                                transform: 'translateY(30px)',
                                transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1)`,
                                backgroundColor: 'var(--color-cream)',
                                borderRadius: '4px',
                                overflow: 'hidden',
                                border: '1px solid var(--color-beige)',
                                cursor: 'pointer',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-4px)';
                                e.currentTarget.style.boxShadow = '0 20px 60px rgba(60, 40, 20, 0.1)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}
                        >
                            {/* Image */}
                            <div
                                className="img-zoom-container"
                                style={{
                                    position: 'relative',
                                    aspectRatio: '4/3',
                                    overflow: 'hidden',
                                }}
                            >
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                                />
                                {/* Tag */}
                                <span
                                    style={{
                                        position: 'absolute',
                                        top: '1rem',
                                        left: '1rem',
                                        backgroundColor: 'var(--color-coffee-dark)',
                                        color: '#FAF8F4',
                                        fontFamily: "'DM Sans', system-ui, sans-serif",
                                        fontSize: '0.62rem',
                                        fontWeight: 400,
                                        letterSpacing: '0.1em',
                                        textTransform: 'uppercase',
                                        padding: '0.35rem 0.75rem',
                                        borderRadius: '2px',
                                        zIndex: 2,
                                    }}
                                >
                                    {item.tag}
                                </span>
                            </div>

                            {/* Info */}
                            <div style={{ padding: '1.5rem' }}>
                                <span
                                    style={{
                                        fontFamily: "'DM Sans', system-ui, sans-serif",
                                        fontSize: '0.65rem',
                                        fontWeight: 300,
                                        letterSpacing: '0.15em',
                                        textTransform: 'uppercase',
                                        color: 'var(--color-warm-tan)',
                                        display: 'block',
                                        marginBottom: '0.5rem',
                                    }}
                                >
                                    {item.category}
                                </span>
                                <h3
                                    style={{
                                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                                        fontSize: '1.5rem',
                                        fontWeight: 500,
                                        color: 'var(--color-espresso)',
                                        marginBottom: '0.75rem',
                                        lineHeight: '1.2',
                                    }}
                                >
                                    {item.name}
                                </h3>
                                <p
                                    style={{
                                        fontFamily: "'DM Sans', system-ui, sans-serif",
                                        fontSize: '0.875rem',
                                        fontWeight: 300,
                                        color: 'var(--color-coffee-light)',
                                        lineHeight: '1.65',
                                        marginBottom: '1.25rem',
                                    }}
                                >
                                    {item.description}
                                </p>
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        borderTop: '1px solid var(--color-beige)',
                                        paddingTop: '1rem',
                                    }}
                                >
                                    <span
                                        style={{
                                            fontFamily: "'Cormorant Garamond', Georgia, serif",
                                            fontSize: '1.2rem',
                                            fontWeight: 600,
                                            color: 'var(--color-coffee)',
                                        }}
                                    >
                                        {item.price}
                                    </span>
                                    <span
                                        style={{
                                            fontFamily: "'DM Sans', system-ui, sans-serif",
                                            fontSize: '0.7rem',
                                            fontWeight: 300,
                                            letterSpacing: '0.1em',
                                            textTransform: 'uppercase',
                                            color: 'var(--color-coffee-light)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.4rem',
                                        }}
                                    >
                                        Order →
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* View Full Menu */}
                <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
                    <button
                        id="menu-view-all"
                        style={{
                            background: 'none',
                            border: '1px solid var(--color-coffee)',
                            color: 'var(--color-coffee)',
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
                            e.currentTarget.style.background = 'var(--color-coffee)';
                            e.currentTarget.style.color = '#FAF8F4';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'none';
                            e.currentTarget.style.color = 'var(--color-coffee)';
                        }}
                    >
                        View Full Menu
                    </button>
                </div>
            </div>
        </section>
    );
}
