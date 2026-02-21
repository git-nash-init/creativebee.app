import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Showreel.css';

gsap.registerPlugin(ScrollTrigger);

const portfolioItems = [
    {
        title: 'Jagadamba Store',
        category: 'Admin Dashboard',
        description: 'A comprehensive admin dashboard for managing distributor orders, revenue analytics, and product inventory with real-time reporting.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
        tech: ['React', 'Supabase', 'TailwindCSS'],
    },
    {
        title: 'The Strength Club',
        category: 'Gym Management',
        description: 'Full-featured gym management platform with member tracking, financial analytics, admission workflows, and automated reporting.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
        tech: ['React', 'TypeScript', 'Firebase'],
    },
    {
        title: 'The Stock Market',
        category: 'Trading Platform',
        description: 'Modern stock market learning platform with technical analysis modules, expert guidance, portfolio management, and certification programs.',
        image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80',
        tech: ['Next.js', 'Chart.js', 'Vite'],
    },
    {
        title: 'E-Commerce Platform',
        category: 'Web Development',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
        description: 'Scalable multi-vendor e-commerce platform with real-time inventory, payment integration, and automated order fulfillment.',
        tech: ['React', 'Node.js', 'PostgreSQL'],
    },
    {
        title: 'AI Chatbot System',
        category: 'AI Automation',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80',
        description: 'Intelligent AI chatbot with custom-trained models, multi-language support, and seamless CRM integration for 24/7 customer engagement.',
        tech: ['Python', 'OpenAI', 'LangChain'],
    },
    {
        title: 'Brand Campaign',
        category: 'Media Advertising',
        image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&q=80',
        description: 'Multi-channel brand campaign with commercial-grade ad films, story-driven social campaigns, and measurable ROI tracking.',
        tech: ['Premiere Pro', 'After Effects'],
    },
    {
        title: 'Social Media Strategy',
        category: 'Digital Marketing',
        image: 'https://images.unsplash.com/photo-1611926653458-09294b3142bf?w=600&q=80',
        description: 'Data-driven social media management with content calendar, analytics dashboards, and audience growth automation.',
        tech: ['Meta Ads', 'Google Analytics'],
    },
    {
        title: 'CRM Dashboard',
        category: 'Cloud CRM',
        image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80',
        description: 'Cloud-based CRM dashboard with sales pipeline tracking, customer insights, and automated follow-up workflows.',
        tech: ['Salesforce', 'Supabase', 'React'],
    },
    {
        title: 'Mobile Application',
        category: 'Web Development',
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80',
        description: 'Cross-platform mobile application with offline-first architecture, push notifications, and native device integration.',
        tech: ['React Native', 'Firebase'],
    },
];

const Showreel = () => {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const ctx = gsap.context(() => {
            /* Header reveal */
            const header = section.querySelector('.showreel-header');
            if (header) {
                gsap.fromTo(header.children,
                    { y: 30, opacity: 0 },
                    {
                        y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: 'power3.out',
                        scrollTrigger: { trigger: header, start: 'top 85%', toggleActions: 'play none none none' },
                    }
                );
            }

            /* Portfolio cards */
            const grid = section.querySelector('.portfolio-grid');
            if (grid) {
                gsap.fromTo(grid.children,
                    { y: 60, opacity: 0, scale: 0.95 },
                    {
                        y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out',
                        scrollTrigger: { trigger: grid, start: 'top 85%', toggleActions: 'play none none none' },
                    }
                );
            }

            /* CTA button */
            const cta = section.querySelector('.showreel-cta');
            if (cta) {
                gsap.fromTo(cta,
                    { y: 20, opacity: 0 },
                    {
                        y: 0, opacity: 1, duration: 0.5, ease: 'power2.out',
                        scrollTrigger: { trigger: cta, start: 'top 90%', toggleActions: 'play none none none' },
                    }
                );
            }
        }, section);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="showreel section" id="portfolio">
            <div className="container">
                <div className="showreel-header">
                    <span className="section-label">Showreel</span>
                    <h2>DESIGN PORTFOLIO</h2>
                    <p>A showcase of our best work across all service areas — dashboards, platforms, and marketing campaigns.</p>
                </div>

                <div className="portfolio-grid">
                    {portfolioItems.map((item, index) => (
                        <div key={index} className={`portfolio-card ${index < 3 ? 'portfolio-card-featured' : ''}`}>
                            <div className="portfolio-card-inner">
                                <img src={item.image} alt={item.title} className="portfolio-image" />
                                <div className="portfolio-card-overlay">
                                    <span className="portfolio-category">{item.category}</span>
                                    <h4 className="portfolio-title">{item.title}</h4>
                                    <p className="portfolio-desc">{item.description}</p>
                                    <div className="portfolio-tech">
                                        {item.tech.map((t, ti) => (
                                            <span key={ti} className="portfolio-tech-tag">{t}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="portfolio-shimmer"></div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="showreel-cta">
                    <a href="#reach-us" className="btn btn-glass-pill">
                        <span>START YOUR PROJECT</span>
                        <span className="btn-arrow">→</span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Showreel;
