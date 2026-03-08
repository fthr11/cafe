'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Menu', href: '#menu' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Experience', href: '#experience' },
    { label: 'Location', href: '#location' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 60);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (href: string) => {
        setMenuOpen(false);
        const el = document.querySelector(href);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <>
            <nav
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 100,
                    padding: '1.25rem 2.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                    backgroundColor: scrolled ? 'rgba(250, 248, 244, 0.92)' : 'transparent',
                    backdropFilter: scrolled ? 'blur(16px)' : 'none',
                    borderBottom: scrolled ? '1px solid rgba(201, 185, 154, 0.2)' : '1px solid transparent',
                }}
            >
                {/* Logo */}
                <Link
                    href="#"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontSize: '1.6rem',
                        fontWeight: 600,
                        letterSpacing: '0.12em',
                        color: scrolled ? 'var(--color-espresso)' : '#FAF8F4',
                        textDecoration: 'none',
                        transition: 'color 0.4s ease',
                    }}
                >
                    AROMA
                </Link>

                {/* Desktop Nav Links */}
                <div
                    style={{
                        display: 'flex',
                        gap: '2.5rem',
                        alignItems: 'center',
                    }}
                    className="nav-desktop"
                >
                    {navLinks.map((link) => (
                        <button
                            key={link.href}
                            onClick={() => handleNavClick(link.href)}
                            style={{
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                fontFamily: "'DM Sans', system-ui, sans-serif",
                                fontSize: '0.8rem',
                                fontWeight: 300,
                                letterSpacing: '0.12em',
                                textTransform: 'uppercase',
                                color: scrolled ? 'var(--color-coffee)' : 'rgba(250, 248, 244, 0.85)',
                                transition: 'color 0.3s ease',
                                padding: '0.25rem 0',
                                position: 'relative',
                            }}
                            onMouseEnter={(e) => {
                                (e.target as HTMLButtonElement).style.color = scrolled
                                    ? 'var(--color-coffee-dark)'
                                    : '#FAF8F4';
                            }}
                            onMouseLeave={(e) => {
                                (e.target as HTMLButtonElement).style.color = scrolled
                                    ? 'var(--color-coffee)'
                                    : 'rgba(250, 248, 244, 0.85)';
                            }}
                        >
                            {link.label}
                        </button>
                    ))}
                    <button
                        onClick={() => handleNavClick('#location')}
                        style={{
                            background: scrolled ? 'var(--color-coffee-dark)' : 'rgba(250, 248, 244, 0.15)',
                            border: `1px solid ${scrolled ? 'var(--color-coffee-dark)' : 'rgba(250, 248, 244, 0.5)'}`,
                            backdropFilter: 'blur(8px)',
                            color: '#FAF8F4',
                            padding: '0.65rem 1.5rem',
                            fontFamily: "'DM Sans', system-ui, sans-serif",
                            fontSize: '0.75rem',
                            fontWeight: 400,
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            cursor: 'pointer',
                            borderRadius: '2px',
                            transition: 'all 0.3s ease',
                        }}
                        onMouseEnter={(e) => {
                            const btn = e.currentTarget;
                            btn.style.backgroundColor = 'var(--color-coffee)';
                            btn.style.borderColor = 'var(--color-coffee)';
                        }}
                        onMouseLeave={(e) => {
                            const btn = e.currentTarget;
                            btn.style.backgroundColor = scrolled
                                ? 'var(--color-coffee-dark)'
                                : 'rgba(250, 248, 244, 0.15)';
                            btn.style.borderColor = scrolled
                                ? 'var(--color-coffee-dark)'
                                : 'rgba(250, 248, 244, 0.5)';
                        }}
                    >
                        Visit Us
                    </button>
                </div>

                {/* Mobile Hamburger */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    style={{
                        display: 'none',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        flexDirection: 'column',
                        gap: '5px',
                        padding: '4px',
                    }}
                    className="nav-mobile-btn"
                    aria-label="Toggle menu"
                >
                    {[0, 1, 2].map((i) => (
                        <span
                            key={i}
                            style={{
                                display: 'block',
                                width: '22px',
                                height: '1px',
                                background: scrolled ? 'var(--color-espresso)' : '#FAF8F4',
                                transition: 'all 0.3s ease',
                                transformOrigin: 'center',
                                transform:
                                    menuOpen && i === 0
                                        ? 'rotate(45deg) translate(4px, 4px)'
                                        : menuOpen && i === 1
                                            ? 'scaleX(0)'
                                            : menuOpen && i === 2
                                                ? 'rotate(-45deg) translate(4px, -4px)'
                                                : 'none',
                            }}
                        />
                    ))}
                </button>
            </nav>

            {/* Mobile Menu */}
            <div
                style={{
                    position: 'fixed',
                    inset: 0,
                    zIndex: 99,
                    backgroundColor: 'var(--color-cream)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '2.5rem',
                    transform: menuOpen ? 'translateY(0)' : 'translateY(-100%)',
                    transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
            >
                {navLinks.map((link) => (
                    <button
                        key={link.href}
                        onClick={() => handleNavClick(link.href)}
                        style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            fontFamily: "'Cormorant Garamond', Georgia, serif",
                            fontSize: '2.5rem',
                            fontWeight: 300,
                            color: 'var(--color-coffee-dark)',
                            letterSpacing: '0.08em',
                            transition: 'color 0.2s ease',
                        }}
                    >
                        {link.label}
                    </button>
                ))}
            </div>

            <style jsx global>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: flex !important; }
        }
      `}</style>
        </>
    );
}
