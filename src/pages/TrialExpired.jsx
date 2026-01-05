import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, CreditCard, ArrowRight } from 'lucide-react';

const TrialExpired = () => {
    return (
        <div className="container" style={{ textAlign: 'center', padding: '8rem 1rem' }}>
            <div className="card shadow-lg" style={{ maxWidth: '600px', margin: '0 auto', padding: '4rem' }}>
                <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: '#fef2f2',
                    color: '#ef4444',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 2rem'
                }}>
                    <Lock size={40} />
                </div>

                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Trial Expired</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', marginBottom: '2.5rem' }}>
                    Your 30-day free trial has come to an end. Upgrade to a Pro plan to continue accessing your personalized diet plans and professional reports.
                </p>

                <div style={{ display: 'grid', gap: '1rem' }}>
                    <Link to="/pricing" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', padding: '1rem' }}>
                        <CreditCard size={20} /> View Upgrade Options <ArrowRight size={20} />
                    </Link>
                    <Link to="/" className="btn btn-outline" style={{ padding: '1rem' }}>
                        Back to Home
                    </Link>
                </div>

                <p style={{ marginTop: '2rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                    Have questions? <a href="#" style={{ color: 'var(--primary)', fontWeight: 600 }}>Contact support</a>
                </p>
            </div>
        </div>
    );
};

export default TrialExpired;
