import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './WhyHireUs.css';

gsap.registerPlugin(ScrollTrigger);

const WhyHireUs = () => {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const ctx = gsap.context(() => {
            /* Heading reveal */
            const heading = section.querySelector('.why-hire-header');
            if (heading) {
                gsap.fromTo(heading.children,
                    { y: 40, opacity: 0 },
                    {
                        y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out',
                        scrollTrigger: { trigger: section, start: 'top 75%', toggleActions: 'play none none none' },
                    }
                );
            }

            /* About grid cards */
            const grid = section.querySelector('.about-grid');
            if (grid) {
                gsap.fromTo(grid.children,
                    { y: 50, opacity: 0 },
                    {
                        y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out',
                        scrollTrigger: { trigger: grid, start: 'top 80%', toggleActions: 'play none none none' },
                    }
                );
            }

            /* Stats bar */
            const stats = section.querySelector('.about-stats');
            if (stats) {
                gsap.fromTo(stats.children,
                    { y: 30, opacity: 0 },
                    {
                        y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out',
                        scrollTrigger: { trigger: stats, start: 'top 90%', toggleActions: 'play none none none' },
                    }
                );
            }
        }, section);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="why-hire section" id="about">
            <div className="container">
                <div className="why-hire-header">
                    <span className="section-label">About Us</span>
                    <h2>CRAFTING TOMORROW'S DIGITAL IDENTITY</h2>
                    <p className="why-hire-desc">
                        We are a full-spectrum creative agency merging design, technology, and intelligence to build brands that lead.
                    </p>
                </div>

                {/* Visual story cards */}
                <div className="about-grid">
                    {/* Large feature card */}
                    <div className="about-card about-card-hero">
                        <img
                            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                            alt="Indian team collaborating on digital project"
                            className="about-card-img"
                        />
                        <div className="about-card-overlay">
                            <div className="about-card-content">
                                <span className="about-tag">Our Approach</span>
                                <h3>Design Meets Intelligence</h3>
                                <p>Every project starts with empathy for your audience and ends with measurable impact. We combine human creativity with AI precision.</p>
                            </div>
                        </div>
                    </div>

                    {/* Service pillars */}
                    <div className="about-card about-card-service glass-card">
                        <div className="about-service-icon">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>
                        </div>
                        <h4>Web & Mobile</h4>
                        <p>Responsive, fast, conversion-focused digital experiences.</p>
                        <div className="about-service-tools">
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" />
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" alt="Next.js" style={{ filter: 'invert(1)' }} />
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" alt="Figma" />
                        </div>
                    </div>

                    <div className="about-card about-card-service glass-card">
                        <div className="about-service-icon">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
                        </div>
                        <h4>AI & Automation</h4>
                        <p>Custom AI agents, chatbots, and intelligent workflow automation.</p>
                        <div className="about-service-tools">
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" />
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" alt="TensorFlow" />
                            <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg" alt="ChatGPT" />
                        </div>
                    </div>

                    <div className="about-card about-card-service glass-card">
                        <div className="about-service-icon">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#EC4899" strokeWidth="1.5"><path d="M23 7l-7 5 7 5V7z" /><rect x="1" y="5" width="15" height="14" rx="2" /></svg>
                        </div>
                        <h4>Media & Ads</h4>
                        <p>Commercial ad films, campaigns, and multi-channel promotion.</p>
                        <div className="about-service-tools">
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/premierepro/premierepro-original.svg" alt="Premiere" />
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/aftereffects/aftereffects-original.svg" alt="After Effects" />
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-original.svg" alt="Photoshop" />
                        </div>
                    </div>

                    <div className="about-card about-card-service glass-card">
                        <div className="about-service-icon">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="1.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>
                        </div>
                        <h4>Marketing & SEO</h4>
                        <p>Data-driven digital marketing across Search, Social, and Ads.</p>
                        <div className="about-service-tools">
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" alt="Google" />
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg" alt="Meta" />
                            <img src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" alt="Instagram" />
                        </div>
                    </div>

                    {/* Automating The Future badge — no box */}
                    <div className="about-card about-card-badge">
                        <span className="about-tag">Automating The Future</span>
                    </div>
                </div>

                {/* Stats bar */}
                <div className="about-stats">
                    <div className="about-stat glass-card">
                        <span className="about-stat-number">500+</span>
                        <span className="about-stat-text">Projects Delivered</span>
                    </div>
                    <div className="about-stat glass-card">
                        <span className="about-stat-number">100+</span>
                        <span className="about-stat-text">Happy Clients</span>
                    </div>
                    <div className="about-stat glass-card">
                        <span className="about-stat-number">5+</span>
                        <span className="about-stat-text">Years Experience</span>
                    </div>
                    <div className="about-stat glass-card">
                        <span className="about-stat-number">24/7</span>
                        <span className="about-stat-text">Support Available</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyHireUs;
