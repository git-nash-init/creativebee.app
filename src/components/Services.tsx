import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Services.css';

gsap.registerPlugin(ScrollTrigger);

const services = [
    {
        number: '01',
        title: 'Website Development',
        subtitle: 'Web Design & Development',
        description:
            'Your website is the heartbeat of your online presence. We build captivating, high-performance websites and applications that fuel your business growth — from concept to launch.',
        promise: 'Your digital presence, engineered for performance and built to scale.',
        features: [
            'Responsive and animation-ready website design',
            'E-commerce development (Shopify, WooCommerce, Custom)',
            'Native and hybrid mobile applications',
            'SEO-optimized and GenAI-ready architecture',
            'Ongoing maintenance and technical support',
        ],
        tools: [
            { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
            { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg', invert: true },
            { name: 'WordPress', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg', invert: true },
            { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
            { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
        ],
        color: '#F5A623',
        images: [
            'https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&q=80',
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
            'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&q=80',
        ],
    },
    {
        number: '02',
        title: 'AI Agents & Automation',
        subtitle: 'AI-Powered Business Solutions',
        description:
            'Harness the power of AI automation and intelligent agents to optimize operations, enhance customer interactions, and drive growth with smarter decision-making.',
        promise: 'Intelligence that works around the clock, so your team can focus on what matters.',
        features: [
            'Custom AI agent development and training',
            'Smart chatbot assistants for 24/7 engagement',
            'Workflow automation with n8n and custom pipelines',
            'Integration with OpenAI, Gemini, Claude & more',
            'Predictive analytics and intelligent insights',
        ],
        tools: [
            { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
            { name: 'TensorFlow', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' },
            { name: 'OpenAI', icon: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg' },
            { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
        ],
        color: '#3B82F6',
        images: [
            'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80',
            'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80',
            'https://images.unsplash.com/photo-1555255707-c07966088b7b?w=600&q=80',
        ],
    },
    {
        number: '03',
        title: 'Media Advertisement',
        subtitle: 'Media Advertising & Film',
        description:
            'Connect with your audience through powerful storytelling. From conceptualization to post-production, we craft commercial campaigns that resonate and convert.',
        promise: 'Stories that captivate and campaigns that deliver measurable results.',
        features: [
            'Pre-production: conceptualization, scripting, storyboards',
            'Professional film production and direction',
            'Post-production: editing, color grading, VFX, sound',
            'Multi-channel ad publishing and paid promotion',
            'Influencer partnership and collaboration campaigns',
        ],
        tools: [
            { name: 'Premiere Pro', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/premierepro/premierepro-original.svg' },
            { name: 'After Effects', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/aftereffects/aftereffects-original.svg' },
            { name: 'Photoshop', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-original.svg' },
            { name: 'Illustrator', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg' },
        ],
        color: '#EC4899',
        images: [
            'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&q=80',
            'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&q=80',
            'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80',
        ],
    },
    {
        number: '04',
        title: 'Digital Marketing',
        subtitle: 'Integrated Digital Marketing',
        description:
            'Boost visibility and drive sustainable growth with expert digital marketing strategies. From social media to SEO to paid ads, we create data-driven pathways for organic growth.',
        promise: 'Visibility that compounds and growth numbers that speak for themselves.',
        features: [
            'Social media marketing and creative storytelling',
            'Search Engine Optimization (SEO)',
            'Generative AI Optimization (GEO)',
            'Google Ads, Meta Ads, and PPC campaigns',
            'Analytics dashboards and performance reporting',
        ],
        tools: [
            { name: 'Google', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg' },
            { name: 'Meta', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg' },
            { name: 'Analytics', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/chrome/chrome-original.svg' },
        ],
        color: '#10B981',
        images: [
            'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=600&q=80',
            'https://images.unsplash.com/photo-1611926653458-09294b3142bf?w=600&q=80',
            'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=600&q=80',
        ],
    },
    {
        number: '05',
        title: 'Cloud CRM Solutions',
        subtitle: 'Cloud-Based Customer Management',
        description:
            'Transform customer relationships with our cloud CRM solutions. Build smarter pipelines, automate follow-ups, and gain actionable insights into your business performance.',
        promise: 'Every customer interaction tracked, analysed, and optimised for retention.',
        features: [
            'Custom CRM platform setup and configuration',
            'Sales pipeline and lead management automation',
            'Customer analytics dashboards and reporting',
            'Third-party integration with existing tools',
            'Training, support, and continuous optimization',
        ],
        tools: [
            { name: 'Salesforce', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/salesforce/salesforce-original.svg' },
            { name: 'Firebase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg' },
            { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
            { name: 'Supabase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg' },
        ],
        color: '#8B5CF6',
        images: [
            'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
            'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&q=80',
            'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80',
        ],
    },
];

const ImageStack = ({ images, color }: { images: string[]; color: string }) => {
    const [active, setActive] = useState<number | null>(null);

    return (
        <div className="image-stack">
            {images.map((src, i) => (
                <div
                    key={i}
                    className={`stack-img-wrap stack-img-${i} ${active !== null && active !== i ? 'stack-greyscale' : ''} ${active === i ? 'stack-active' : ''}`}
                    style={{
                        '--stack-color': color,
                    } as React.CSSProperties}
                    onMouseEnter={() => setActive(i)}
                    onMouseLeave={() => setActive(null)}
                >
                    <img src={src} alt={`Project ${i + 1}`} className="stack-img" loading="eager" />
                </div>
            ))}
        </div>
    );
};

const Services = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const panelsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const panels = panelsRef.current.filter(Boolean) as HTMLDivElement[];

            panels.forEach((panel) => {
                /* Pin each panel for scroll-driven UX */
                ScrollTrigger.create({
                    trigger: panel,
                    start: 'top top',
                    end: '+=100%',
                    pin: true,
                    pinSpacing: true,
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="services" id="services">
            <div className="services-header">
                <div className="container">
                    <span className="section-label">What We Do</span>
                    <h2>OUR SERVICES</h2>
                    <p className="services-header-desc">
                        From building stunning websites to deploying AI-powered automation, we offer a comprehensive suite of services designed to elevate your brand across every digital channel.
                    </p>
                    <div className="services-header-pills">
                        {services.map((s, i) => (
                            <a key={i} href={`#service-${s.number}`} className="service-pill glass" style={{ borderColor: `${s.color}40` }}>
                                <span className="service-pill-num" style={{ color: s.color }}>{s.number}</span>
                                <span>{s.title}</span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {services.map((service, index) => (
                <div
                    key={index}
                    ref={(el) => { panelsRef.current[index] = el; }}
                    className="service-panel"
                    id={`service-${service.number}`}
                >
                    <div className="container service-panel-inner">
                        <div className="service-left">
                            <div className="service-number-row">
                                <div
                                    className="service-number"
                                    style={{ '--service-color': service.color } as React.CSSProperties}
                                >
                                    {service.number}
                                </div>
                                <div className="service-name-side" style={{ color: service.color }}>
                                    {service.title}
                                </div>
                            </div>

                            <ImageStack images={service.images} color={service.color} />
                        </div>

                        <div className="service-content">
                            <div className="service-content-inner glass-card">
                                <span className="service-tag" style={{ color: service.color, borderColor: service.color }}>
                                    {service.subtitle}
                                </span>
                                <h3>{service.title}</h3>
                                <p className="service-desc">{service.description}</p>

                                <div className="service-features">
                                    {service.features.map((feature, fi) => (
                                        <div key={fi} className="service-feature">
                                            <span className="feature-dot" style={{ background: service.color }}></span>
                                            {feature}
                                        </div>
                                    ))}
                                </div>

                                <p className="service-promise" style={{ borderLeftColor: service.color }}>
                                    {service.promise}
                                </p>

                                {/* Tools */}
                                <div className="service-tools">
                                    <span className="service-tools-label">Popular Tools We Use</span>
                                    <div className="service-tools-list">
                                        {service.tools.map((tool, ti) => (
                                            <div key={ti} className="service-tool" title={tool.name}>
                                                <img
                                                    src={tool.icon}
                                                    alt={tool.name}
                                                    style={tool.invert ? { filter: 'invert(1)' } : undefined}
                                                />
                                                <span>{tool.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="service-actions">
                                    <a href="#reach-us" className="btn btn-glow" style={{ '--glow-color': service.color } as React.CSSProperties}>
                                        <span className="btn-glow-bg" style={{ background: service.color }}></span>
                                        <span className="btn-glow-text">GET IN TOUCH</span>
                                    </a>
                                    <a href="#portfolio" className="btn btn-glass-pill" style={{ borderColor: `${service.color}40`, color: service.color }}>
                                        <span>VIEW WORK</span>
                                        <span className="btn-arrow">→</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="service-ambient" style={{ background: `radial-gradient(ellipse at 30% 50%, ${service.color}12 0%, transparent 60%)` }}></div>
                </div>
            ))}
        </section>
    );
};

export default Services;
