import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <div className="footer-logo">
                            <svg className="logo-icon" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M20 2L36.66 12V28L20 38L3.34 28V12L20 2Z" stroke="#F5A623" strokeWidth="2" fill="rgba(245,166,35,0.1)" />
                                <path d="M20 10C14.48 10 10 14.48 10 20C10 25.52 14.48 30 20 30C22.4 30 24.6 29.1 26.3 27.6L28 30H30V20C30 14.48 25.52 10 20 10ZM20 26C16.69 26 14 23.31 14 20C14 16.69 16.69 14 20 14C23.31 14 26 16.69 26 20C26 23.31 23.31 26 20 26Z" fill="#F5A623" />
                            </svg>
                            <span className="footer-logo-text">Creative<span className="text-accent">Bee</span></span>
                        </div>
                        <p className="footer-desc">
                            A premier digital branding, AI automation, and web development agency. We create experiences that transform businesses.
                        </p>
                        <div className="footer-socials">
                            <a href="#" className="footer-social" aria-label="Instagram">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                            </a>
                            <a href="#" className="footer-social" aria-label="LinkedIn">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                            </a>
                            <a href="#" className="footer-social" aria-label="X / Twitter">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                            </a>
                            <a href="#" className="footer-social" aria-label="YouTube">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.08c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.41z" /><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" /></svg>
                            </a>
                        </div>
                    </div>

                    <div className="footer-links-group">
                        <h5>Services</h5>
                        <a href="#services">Website Development</a>
                        <a href="#services">AI Agents & Automation</a>
                        <a href="#services">Media Advertisement</a>
                        <a href="#services">Digital Marketing</a>
                        <a href="#services">Cloud CRM Solutions</a>
                    </div>

                    <div className="footer-links-group">
                        <h5>Company</h5>
                        <a href="#about">About Us</a>
                        <a href="#portfolio">Portfolio</a>
                        <a href="#">Careers</a>
                        <a href="#">Blog</a>
                        <a href="#contact">Contact</a>
                    </div>

                    <div className="footer-links-group">
                        <h5>Resources</h5>
                        <a href="#">Case Studies</a>
                        <a href="#">FAQ</a>
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <div className="footer-copyright">
                        © 2025 CreativeBee.app — All rights reserved.
                    </div>
                    <div className="footer-made">
                        Made with 🐝 by CreativeBee
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
