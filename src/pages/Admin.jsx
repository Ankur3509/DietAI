import React, { useEffect, useState } from 'react';
import { storage } from '../services/storage';
import { Users, FileText, Shield } from 'lucide-react';

const AdminPanel = () => {
    const [users, setUsers] = useState([]);
    const [profiles, setProfiles] = useState([]);
    const [plans, setPlans] = useState([]);

    useEffect(() => {
        // In a real app, this would be an API call like fetch('/api/admin/users')
        const allUsers = storage.get('dietai_users');
        const allProfiles = storage.get('dietai_profiles');
        const allPlans = storage.get('dietai_plans');

        setUsers(allUsers);
        setProfiles(allProfiles);
        setPlans(allPlans);
    }, []);

    const getUserProfile = (userId) => profiles.find(p => p.userId === userId);
    const getUserPlan = (userId) => plans.find(p => p.userId === userId);

    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <h1 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Shield size={32} color="var(--primary)" />
                Admin Dashboard
            </h1>
            <p style={{ marginBottom: '3rem', color: 'var(--text-muted)' }}>
                View all registered users and their generated diet plans. (Local MVP Database)
            </p>

            <div className="card">
                <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Users size={20} /> User Registry
                </h3>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                        <thead>
                            <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', textAlign: 'left' }}>
                                <th style={{ padding: '1rem' }}>User / Email</th>
                                <th style={{ padding: '1rem' }}>Joined</th>
                                <th style={{ padding: '1rem' }}>Status</th>
                                <th style={{ padding: '1rem' }}>Health Profile</th>
                                <th style={{ padding: '1rem' }}>Active Plan ID</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.length === 0 && (
                                <tr>
                                    <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>No users found in database.</td>
                                </tr>
                            )}
                            {users.map(u => {
                                const profile = getUserProfile(u.id);
                                const plan = getUserPlan(u.id);
                                return (
                                    <tr key={u.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                                        <td style={{ padding: '1rem' }}>
                                            <div style={{ fontWeight: 600 }}>{u.name}</div>
                                            <div style={{ color: '#64748b', fontSize: '0.8rem' }}>{u.email}</div>
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            {new Date(u.trial_start_date).toLocaleDateString()}
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{
                                                padding: '0.25rem 0.75rem',
                                                borderRadius: '20px',
                                                fontSize: '0.75rem',
                                                fontWeight: 700,
                                                background: u.subscription_tier === 'expired' ? '#fef2f2' : '#f0fdf4',
                                                color: u.subscription_tier === 'expired' ? '#ef4444' : '#16a34a'
                                            }}>
                                                {u.subscription_tier.replace('_', ' ').toUpperCase()}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            {profile ? (
                                                <div style={{ fontSize: '0.8rem' }}>
                                                    <div>{profile.gender}, {profile.age}yrs</div>
                                                    <div>{profile.goal.replace('_', ' ')}</div>
                                                </div>
                                            ) : <span style={{ color: '#cbd5e1' }}>--</span>}
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            {plan ? (
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                    <FileText size={14} color="var(--primary)" />
                                                    Plan Generated
                                                </div>
                                            ) : <span style={{ color: '#cbd5e1' }}>No Plan</span>}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#fffbeb', borderRadius: '8px', border: '1px solid #fcd34d' }}>
                <h4 style={{ color: '#92400e', marginBottom: '0.5rem' }}>Technical Note</h4>
                <p style={{ fontSize: '0.9rem', color: '#b45309' }}>
                    Currently running in <strong>MVP Mode</strong>. All data is stored in the browser's LocalStorage.
                    In a real production environment, this page would fetch data from a cloud database like MongoDB, PostgreSQL, or Firebase.
                </p>
            </div>
        </div>
    );
};

export default AdminPanel;
