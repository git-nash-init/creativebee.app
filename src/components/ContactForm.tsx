import { useState, useRef } from 'react';
import './ContactForm.css';

const ContactForm = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        alert('Thank you! We will reach out to you shortly.');
        setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    };

    return (
        <section ref={sectionRef} className="contact-form-section section" id="reach-us">
            <div className="container">
                <div className="contact-form-header">
                    <span className="section-label">Reach Us</span>
                    <h2>LET'S BUILD SOMETHING GREAT</h2>
                    <p>Tell us about your project and we'll get back to you within 24 hours.</p>
                </div>

                <div className="contact-form-grid">
                    <form className="contact-form-card glass-card" onSubmit={handleSubmit}>
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="name">Full Name</label>
                                <input
                                    type="text" id="name" name="name" placeholder="Your name"
                                    value={formData.name} onChange={handleChange} required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email" id="email" name="email" placeholder="you@example.com"
                                    value={formData.email} onChange={handleChange} required
                                />
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="phone">Phone</label>
                                <input
                                    type="tel" id="phone" name="phone" placeholder="+91 98765 43210"
                                    value={formData.phone} onChange={handleChange}
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="service">Service Interested In</label>
                                <select id="service" name="service" value={formData.service} onChange={handleChange} required>
                                    <option value="">Select a service</option>
                                    <option value="web">Website Development</option>
                                    <option value="ai">AI Agents & Automation</option>
                                    <option value="media">Media Advertisement</option>
                                    <option value="marketing">Digital Marketing</option>
                                    <option value="crm">Cloud CRM Solutions</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Your Message</label>
                            <textarea
                                id="message" name="message" rows={4} placeholder="Tell us about your project..."
                                value={formData.message} onChange={handleChange} required
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-glow form-submit-btn">
                            <span className="btn-glow-bg"></span>
                            <span className="btn-glow-text">SEND MESSAGE</span>
                        </button>
                    </form>

                    <div className="contact-form-info">
                        <a href="mailto:hello@creativebee.app" className="contact-info-card glass-card">
                            <div className="contact-info-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                                </svg>
                            </div>
                            <div>
                                <span className="contact-info-label">Email Us</span>
                                <span className="contact-info-value">hello@creativebee.app</span>
                            </div>
                        </a>

                        <a href="tel:+919876543210" className="contact-info-card glass-card">
                            <div className="contact-info-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                </svg>
                            </div>
                            <div>
                                <span className="contact-info-label">Call Us</span>
                                <span className="contact-info-value">+91 98765 43210</span>
                            </div>
                        </a>

                        <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="contact-info-card glass-card">
                            <div className="contact-info-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="1.5">
                                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                                </svg>
                            </div>
                            <div>
                                <span className="contact-info-label">WhatsApp</span>
                                <span className="contact-info-value">Chat with Us</span>
                            </div>
                        </a>

                        <a href="https://maps.google.com/?q=India" target="_blank" rel="noopener noreferrer" className="contact-info-card glass-card">
                            <div className="contact-info-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                                </svg>
                            </div>
                            <div>
                                <span className="contact-info-label">Location</span>
                                <span className="contact-info-value">India</span>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactForm;
