import React from 'react';

const Legal = () => {
    return (
        <div className="container" style={{ padding: '4rem 1rem', maxWidth: '800px' }}>
            <section style={{ marginBottom: '4rem' }}>
                <h1>Medical Disclaimer</h1>
                <div className="card" style={{ marginTop: '1.5rem', background: '#fef2f2', borderLeft: '4px solid #ef4444' }}>
                    <p style={{ fontWeight: 600 }}>This website (DietAI) provides science-based dietary planning based on user-provided data. It is NOT medical advice.</p>
                    <p style={{ marginTop: '1rem' }}>The information provided is for educational purposes only. Always consult with a qualified health professional, physician, or registered dietitian before starting any new diet, exercise program, or making changes to your healthcare regimen.</p>
                    <p style={{ marginTop: '1rem' }}>If you have specific medical conditions (e.g. Chronic Kidney Disease, Type 1 Diabetes, Pregnancy), the deterministic logic may not account for your unique physiological needs. Do not use this service as a replacement for clinical consultation.</p>
                </div>
            </section>

            <section style={{ marginBottom: '4rem' }}>
                <h2>Privacy Policy</h2>
                <p style={{ marginTop: '1.5rem' }}>We take your health data privacy seriously. Your health profiles and diet plans are stored locally on your device or in our secure mock database for the purpose of generating your reports. We do not sell your personal data to third parties.</p>
            </section>

            <section style={{ marginBottom: '4rem' }}>
                <h2>Terms of Service</h2>
                <p style={{ marginTop: '1.5rem' }}>By using DietAI, you agree that you are at least 18 years of age and that you use this service at your own risk. DietAI is not liable for any health complications arising from following the generated plans.</p>
            </section>
        </div>
    );
};

export default Legal;
