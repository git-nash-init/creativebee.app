import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ContactCTA.css';

gsap.registerPlugin(ScrollTrigger);

const ContactCTA = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const btnRef = useRef<HTMLAnchorElement>(null);

    useEffect(() => {
        const section = sectionRef.current;
        const btn = btnRef.current;
        if (!section || !btn) return;

        const ctx = gsap.context(() => {
            // Stagger headline reveal — plays once, stays visible
            const lines = section.querySelectorAll('.cta-line');
            gsap.from(lines, {
                y: 60, opacity: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out',
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    toggleActions: 'play none none none',
                },
            });

            // Subtext and button
            gsap.from(section.querySelector('.cta-subtext')!, {
                y: 30, opacity: 0, duration: 0.6, ease: 'power2.out',
                scrollTrigger: {
                    trigger: section,
                    start: 'top 70%',
                    toggleActions: 'play none none none',
                },
            });

            gsap.from(btn, {
                y: 20, opacity: 0, duration: 0.5, ease: 'power2.out',
                scrollTrigger: {
                    trigger: section,
                    start: 'top 65%',
                    toggleActions: 'play none none none',
                },
            });
        }, section);

        // Magnetic button
        const handleMove = (e: MouseEvent) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: 'power2.out' });
        };

        const handleLeave = () => {
            gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' });
        };

        btn.addEventListener('mousemove', handleMove);
        btn.addEventListener('mouseleave', handleLeave);

        return () => {
            ctx.revert();
            btn.removeEventListener('mousemove', handleMove);
            btn.removeEventListener('mouseleave', handleLeave);
        };
    }, []);

    return (
        <section ref={sectionRef} className="contact-cta section" id="contact">
            <div className="cta-ambient"></div>
            <div className="container cta-content">
                <div className="cta-headline">
                    <div className="cta-line">
                        <span>READY TO</span>
                    </div>
                    <div className="cta-line">
                        <span className="text-accent">TRANSFORM</span>
                    </div>
                    <div className="cta-line">
                        <span>YOUR BRAND?</span>
                    </div>
                </div>

                <p className="cta-subtext">
                    Let's start a conversation about how we can elevate your digital presence.
                </p>

                <a ref={btnRef} href="#reach-us" className="cta-magnetic-btn">
                    <span className="cta-btn-text">GET IN TOUCH</span>
                    <span className="cta-btn-arrow">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                        </svg>
                    </span>
                </a>
            </div>
        </section>
    );
};

export default ContactCTA;
