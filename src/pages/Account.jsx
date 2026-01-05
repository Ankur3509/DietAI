import React from 'react';
import { storage } from '../services/storage';
import { User, Mail, Calendar, CreditCard, Shield } from 'lucide-react';

const Account = ({ user, setUser }) => {
    const profile = storage.getProfile(user.id);

    const handleResetProfile = () => {
        if (window.confirm('Are you sure you want to reset your health profile? This will delete your current diet plan.')) {
            // Logic to clear profile/plan
            const profiles = storage.get('dietai_profiles').filter(p => p.userId !== user.id);
            const plans = storage.get('dietai_plans').filter(p => p.userId !== user.id);
            storage.save('dietai_profiles', profiles);
            storage.save('dietai_plans', plans);
            window.location.reload();
        }
    };

    const trialEndDate = new Date(user.trial_start_date);
    trialEndDate.setDate(trialEndDate.getDate() + 30);

    return (
        <div className="container" style={{ maxWidth: '800px', padding: '4rem 1rem' }}>
            <h1 style={{ marginBottom: '3rem' }}>Account Settings</h1>

            <div style={{ display: 'grid', gap: '2rem' }}>
                <section className="card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                        <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                            <User size={32} />
                        </div>
                        <div>
                            <h3 style={{ margin: 0 }}>{user.name}</h3>
                            <p style={{ color: 'var(--text-muted)', margin: 0 }}>{user.email}</p>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                        <div>
                            <label style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>Membership</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, marginTop: '0.25rem' }}>
                                <Shield size={18} color="var(--primary)" />
                                <span style={{ textTransform: 'capitalize' }}>{user.subscription_tier.replace('_', ' ')}</span>
                            </div>
                        </div>
                        <div>
                            <label style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>Trial Ends On</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, marginTop: '0.25rem' }}>
                                <Calendar size={18} color="var(--primary)" />
                                <span>{trialEndDate.toLocaleDateString()}</span>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="card">
                    <h4 style={{ marginBottom: '1.5rem' }}>Health Profile</h4>
                    {profile ? (
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <p><strong>Goal:</strong> {profile.goal}</p>
                            <p><strong>Conditions:</strong> {profile.conditions.join(', ') || 'None'}</p>
                            <button onClick={handleResetProfile} className="btn btn-outline" style={{ marginTop: '1rem', color: '#ef4444' }}>Reset Health Data</button>
                        </div>
                    ) : (
                        <p style={{ color: 'var(--text-muted)' }}>No health profile found.</p>
                    )}
                </section>

                <section className="card">
                    <h4 style={{ marginBottom: '1.5rem' }}>Billing & Subscriptions</h4>
                    <div className="glass" style={{ padding: '2rem', textAlign: 'center', borderRadius: 'var(--radius-md)' }}>
                        <CreditCard size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
                        <p style={{ fontWeight: 600 }}>No active paid subscription</p>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>You are currently on the Free Trial. Managed by DietAI.</p>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Account;
