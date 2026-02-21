import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Testimonials.css';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
    {
        name: 'Ravi Sharma',
        role: 'CEO, TechNova Solutions',
        text: 'CreativeBee transformed our entire digital presence. Their AI chatbot reduced our support load by 60% and the new website doubled our lead generation within a quarter.',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80',
    },
    {
        name: 'Priya Mehta',
        role: 'Marketing Head, GreenLeaf Organics',
        text: 'The digital marketing campaign they ran for us was phenomenal. Our social media engagement grew 300% and we saw a real, measurable impact on revenue.',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&q=80',
    },
    {
        name: 'Arjun Patel',
        role: 'Founder, CloudPeak CRM',
        text: 'Their CRM solution is exactly what we needed. Clean, intuitive, and integrated perfectly with our existing workflow. The team\'s support was outstanding throughout.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    },
    {
        name: 'Anita Desai',
        role: 'Director, VibeMedia Studios',
        text: 'The ad film CreativeBee produced for us was incredible. From storyboarding to final cut, every step was handled with absolute professionalism and creative brilliance.',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80',
    },
    {
        name: 'Karthik Nair',
        role: 'CTO, FinEdge Technologies',
        text: 'The AI automation solutions saved us hundreds of man-hours monthly. Their n8n workflows and custom agents are a game-changer for our operations.',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
    },
    {
        name: 'Sunita Rao',
        role: 'Owner, SpiceRoute E-commerce',
        text: 'Our Shopify store went from zero to generating real revenue within weeks. The design, SEO, and ads strategy were all handled beautifully under one roof.',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80',
    },
];

const Testimonials = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const ctx = gsap.context(() => {
            const header = section.querySelector('.testimonials-header');
            if (header) {
                gsap.fromTo(header,
                    { y: 40, opacity: 0 },
                    {
                        y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
                        scrollTrigger: { trigger: section, start: 'top 75%', toggleActions: 'play none none none' },
                    }
                );
            }
        }, section);

        return () => ctx.revert();
    }, []);

    // Auto-scroll the carousel
    useEffect(() => {
        const track = trackRef.current;
        if (!track || isPaused) return;

        let animFrame: number;
        let scrollPos = track.scrollLeft;
        const speed = 0.5;

        const scroll = () => {
            scrollPos += speed;
            // Reset to start when we've scrolled through half (the cloned set)
            if (scrollPos >= track.scrollWidth / 2) {
                scrollPos = 0;
            }
            track.scrollLeft = scrollPos;
            animFrame = requestAnimationFrame(scroll);
        };

        animFrame = requestAnimationFrame(scroll);
        return () => cancelAnimationFrame(animFrame);
    }, [isPaused]);

    // Double the testimonials for infinite scroll illusion
    const doubledTestimonials = [...testimonials, ...testimonials];

    return (
        <section ref={sectionRef} className="testimonials section" id="testimonials">
            <div className="testimonials-bg-title">VOICES</div>
            <div className="container">
                <div className="testimonials-header">
                    <span className="section-label">Testimonials</span>
                    <h2>WHAT OUR CLIENTS SAY</h2>
                </div>
            </div>

            <div
                ref={trackRef}
                className="testimonials-track"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
            >
                {doubledTestimonials.map((t, i) => (
                    <div key={i} className="testimonial-card glass-card">
                        <svg className="testimonial-quote" width="32" height="32" viewBox="0 0 24 24" fill="var(--color-primary)" opacity="0.3">
                            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
                        </svg>

                        <p className="testimonial-text">{t.text}</p>

                        <div className="testimonial-author">
                            <img src={t.avatar} alt={t.name} className="testimonial-avatar" />
                            <div>
                                <div className="testimonial-name">{t.name}</div>
                                <div className="testimonial-role">{t.role}</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;
