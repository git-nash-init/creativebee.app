import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Hero.css';

const Hero = () => {
    const heroRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const hero = heroRef.current;
        if (!hero) return;

        const ctx = gsap.context(() => {
            /* Headline lines slide-up reveal */
            const lines = hero.querySelectorAll('.hero-line');
            gsap.fromTo(lines,
                { y: 60, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.18, ease: 'power3.out', delay: 0.3 }
            );

            /* Subtext */
            const subtext = hero.querySelector('.hero-subtext');
            if (subtext) {
                gsap.fromTo(subtext,
                    { y: 25, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.9 }
                );
            }

            /* CTA buttons */
            const cta = hero.querySelector('.hero-cta');
            if (cta) {
                gsap.fromTo(cta,
                    { y: 20, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out', delay: 1.1 }
                );
            }

            /* Hero image */
            const imageWrap = hero.querySelector('.hero-right');
            if (imageWrap) {
                gsap.fromTo(imageWrap,
                    { x: 80, opacity: 0 },
                    { x: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.5 }
                );

                gsap.to(imageWrap, {
                    y: -15,
                    duration: 3,
                    ease: 'sine.inOut',
                    yoyo: true,
                    repeat: -1,
                    delay: 1.5,
                });
            }

            /* Stat cards */
            const statCards = hero.querySelector('.hero-stat-cards');
            if (statCards) {
                gsap.fromTo(statCards.children,
                    { y: 30, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.5, stagger: 0.12, ease: 'power2.out', delay: 1.3 }
                );
            }
        }, hero);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={heroRef} className="hero section section-full" id="home">
            <div className="hero-bg">
                <div className="hero-gradient hero-gradient-1"></div>
                <div className="hero-gradient hero-gradient-2"></div>
                <div className="hero-gradient hero-gradient-3"></div>
                <div className="hero-grid"></div>
            </div>

            <div className="container hero-content">
                <div className="hero-split">
                    <div className="hero-left">
                        <div className="hero-headline">
                            <div className="hero-line">
                                <span className="hero-line-text">WE ARE</span>
                            </div>
                            <div className="hero-line">
                                <span className="hero-line-text">CREATIVE BRANDING <span className="text-accent">&</span></span>
                            </div>
                            <div className="hero-line">
                                <span className="hero-line-text text-accent">AI AUTOMATION AGENCY</span>
                            </div>
                        </div>

                        <p className="hero-subtext">
                            We harness AI-driven technologies and creative brilliance to transform your brand, automate your workflows, and accelerate your business growth.
                        </p>

                        <div className="hero-cta">
                            <a href="#contact" className="btn btn-glow">
                                <span className="btn-glow-bg"></span>
                                <span className="btn-glow-text">GET IN TOUCH</span>
                            </a>
                            <a href="#services" className="btn btn-glass-pill">
                                <span>OUR SERVICES</span>
                                <span className="btn-arrow">→</span>
                            </a>
                        </div>
                    </div>

                    <div className="hero-right">
                        <div className="hero-image-wrapper">
                            <img
                                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80"
                                alt="Indian professionals collaborating in modern office"
                                className="hero-image"
                            />
                            <div className="hero-image-overlay"></div>
                            <div className="hero-image-border"></div>

                            <div className="hero-float-card float-card-1 glass animate-float">
                                <span className="float-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                                </span>
                                <span className="float-text">500+ Projects</span>
                            </div>
                            <div className="hero-float-card float-card-2 glass animate-float" style={{ animationDelay: '1.5s' }}>
                                <span className="float-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                                </span>
                                <span className="float-text">5-Star Rated</span>
                            </div>
                            <div className="hero-float-card float-card-3 glass animate-float" style={{ animationDelay: '3s' }}>
                                <span className="float-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                                </span>
                                <span className="float-text">100+ Clients</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="hero-stat-cards">
                    <div className="hero-stat glass-card animate-float">
                        <div className="stat-icon-wrap">
                            <img src="https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=100&q=80" alt="AI" className="stat-thumb" />
                        </div>
                        <div>
                            <div className="stat-value">AI Agents</div>
                            <div className="stat-label">Intelligent Automation</div>
                        </div>
                    </div>
                    <div className="hero-stat glass-card animate-float" style={{ animationDelay: '1s' }}>
                        <div className="stat-icon-wrap">
                            <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100&q=80" alt="Web" className="stat-thumb" />
                        </div>
                        <div>
                            <div className="stat-value">Web Design</div>
                            <div className="stat-label">Modern Experiences</div>
                        </div>
                    </div>
                    <div className="hero-stat glass-card animate-float" style={{ animationDelay: '2s' }}>
                        <div className="stat-icon-wrap">
                            <img src="https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=100&q=80" alt="Marketing" className="stat-thumb" />
                        </div>
                        <div>
                            <div className="stat-value">Digital Marketing</div>
                            <div className="stat-label">Data-Driven Growth</div>
                        </div>
                    </div>
                    <div className="hero-stat glass-card animate-float" style={{ animationDelay: '3s' }}>
                        <div className="stat-icon-wrap">
                            <img src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=100&q=80" alt="Cloud" className="stat-thumb" />
                        </div>
                        <div>
                            <div className="stat-value">Cloud CRM</div>
                            <div className="stat-label">Smart Solutions</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="hero-scroll-indicator">
                <div className="scroll-line"></div>
                <span>Scroll to explore</span>
            </div>
        </section>
    );
};

export default Hero;
