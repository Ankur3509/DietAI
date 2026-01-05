import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Shield, Zap, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

const LandingPage = () => {
    return (
        <div className="landing-page">
            <section className="hero">
                <div className="container">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        Science-Based <span style={{ color: 'var(--primary)' }}>Personalized</span> Diet Planner
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Get a professional, data-driven nutrition plan tailored to your health profile, goals, and medical conditions. No AI guesswork, just deterministic science.
                    </motion.p>
                    <motion.div
                        className="hero-ctas"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <Link to="/signup" className="btn btn-primary btn-lg">
                            Start Free 30-Day Trial <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
                        </Link>
                        <Link to="/pricing" className="btn btn-outline btn-lg" style={{ marginLeft: '1rem' }}>
                            View Plans
                        </Link>
                    </motion.div>
                </div>
            </section>

            <section className="features container">
                <div className="section-header" style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2>Why Choose DietAI?</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Precision nutrition for real results.</p>
                </div>
                <div className="features-grid">
                    <div className="feature-card card">
                        <div className="feature-icon"><CheckCircle size={32} /></div>
                        <h3>Fully Personalized</h3>
                        <p>Every plan is calculated based on your unique BMR, TDEE, and activity level.</p>
                    </div>
                    <div className="feature-card card">
                        <div className="feature-icon"><Shield size={32} /></div>
                        <h3>Disease-Aware</h3>
                        <p>Our engine accounts for Diabetes, BP, Thyroid, PCOS, and more.</p>
                    </div>
                    <div className="feature-card card">
                        <div className="feature-icon"><FileText size={32} /></div>
                        <h3>Printable Reports</h3>
                        <p>Get professional PDF reports to share with your doctor or keep on your fridge.</p>
                    </div>
                </div>
            </section>

            <section className="trust glass" style={{ padding: '4rem 0', marginTop: '4rem' }}>
                <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <Zap color="var(--primary)" />
                        <span style={{ fontWeight: 600 }}>Deterministic Logic</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <Shield color="var(--primary)" />
                        <span style={{ fontWeight: 600 }}>Not Medical Advice</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <FileText color="var(--primary)" />
                        <span style={{ fontWeight: 600 }}>Professional Standards</span>
                    </div>
                </div>
            </section>

            <section className="cta-banner container" style={{ margin: '8rem auto' }}>
                <div className="card glass" style={{ textAlign: 'center', padding: '5rem', background: 'var(--primary)', color: 'white' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Ready to transform your health?</h2>
                    <p style={{ fontSize: '1.25rem', marginBottom: '2.5rem', opacity: 0.9 }}>Join thousands who use science-based planning to reach their goals.</p>
                    <Link to="/signup" className="btn btn-primary" style={{ background: 'white', color: 'var(--primary)', padding: '1rem 2rem' }}>
                        Get Started Now
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
