import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Navbar.css';

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
    const navRef = useRef<HTMLElement>(null);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const nav = navRef.current;
        if (!nav) return;

        const showAnim = gsap.from(nav, {
            yPercent: -100,
            paused: true,
            duration: 0.3,
            ease: 'power2.out',
        }).progress(1);

        ScrollTrigger.create({
            start: 'top top',
            end: 99999,
            onUpdate: (self) => {
                if (self.direction === -1) {
                    showAnim.play();
                } else {
                    showAnim.reverse();
                }
            },
        });

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <nav ref={navRef} className="navbar glass-strong" id="navbar">
            <div className="navbar-inner">
                <a href="#" className="navbar-logo">
                    <svg className="logo-icon" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 2L36.66 12V28L20 38L3.34 28V12L20 2Z" stroke="#F5A623" strokeWidth="2" fill="rgba(245,166,35,0.1)" />
                        <path d="M20 10C14.48 10 10 14.48 10 20C10 25.52 14.48 30 20 30C22.4 30 24.6 29.1 26.3 27.6L28 30H30V20C30 14.48 25.52 10 20 10ZM20 26C16.69 26 14 23.31 14 20C14 16.69 16.69 14 20 14C23.31 14 26 16.69 26 20C26 23.31 23.31 26 20 26Z" fill="#F5A623" />
                    </svg>
                    <span className="logo-text">Creative<span className="logo-accent">Bee</span></span>
                </a>

                <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
                    <a href="#home" className="nav-link" onClick={() => setMenuOpen(false)}>Home</a>
                    <a href="#about" className="nav-link" onClick={() => setMenuOpen(false)}>About</a>
                    <a href="#services" className="nav-link" onClick={() => setMenuOpen(false)}>Services</a>
                    <a href="#portfolio" className="nav-link" onClick={() => setMenuOpen(false)}>Portfolio</a>
                    <a href="#contact" className="nav-link" onClick={() => setMenuOpen(false)}>Contact</a>
                </div>

                <div className="navbar-actions">
                    <div className="nav-socials">
                        <a href="#" className="social-link" aria-label="Instagram">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                        </a>
                        <a href="#" className="social-link" aria-label="LinkedIn">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                        </a>
                        <a href="#" className="social-link" aria-label="X / Twitter">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                        </a>
                    </div>
                    <a href="#contact" className="btn btn-primary nav-cta">GET IN TOUCH</a>
                    <button
                        className={`menu-toggle ${menuOpen ? 'open' : ''}`}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
