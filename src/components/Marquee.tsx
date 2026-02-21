import './Marquee.css';

const MARQUEE_ITEMS = [
    'WEBSITE DEVELOPMENT',
    'AI AUTOMATION',
    'DIGITAL MARKETING',
    'MEDIA ADVERTISING',
    'CLOUD CRM',
    'UI/UX DESIGN',
    'AI AGENTS',
    'CREATIVE BRANDING',
];

const Marquee = () => {
    const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

    return (
        <div className="marquee-wrapper">
            <div className="marquee-track">
                {items.map((item, i) => (
                    <div key={i} className="marquee-item">
                        <span className="dot"></span>
                        {item}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Marquee;
