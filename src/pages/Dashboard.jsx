import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { storage } from '../services/storage';
import { FileText, Calendar, TrendingUp, AlertCircle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = ({ user }) => {
    const [profile, setProfile] = useState(null);
    const [plan, setPlan] = useState(null);
    const [selectedDayIndex, setSelectedDayIndex] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        const p = storage.getProfile(user.id);
        const d = storage.getDietPlan(user.id);
        setProfile(p);
        setPlan(d);
    }, [user.id]);

    if (!profile) {
        return (
            <div className="container" style={{ textAlign: 'center', padding: '6rem 0' }}>
                <div className="card shadow-lg" style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <AlertCircle size={48} color="var(--primary)" style={{ marginBottom: '1.5rem' }} />
                    <h2>Finish Your Profile</h2>
                    <p style={{ margin: '1rem 0 2rem', color: 'var(--text-muted)' }}>We need your health data to generate your personalized science-based diet plan.</p>
                    <Link to="/health-form" className="btn btn-primary">Complete Health Form</Link>
                </div>
            </div>
        );
    }

    const trialDaysLeft = 30 - Math.ceil((new Date() - new Date(user.trial_start_date)) / (1000 * 60 * 60 * 24));

    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem' }}>Welcome back, {user.name.split(' ')[0]}</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Your personalized nutrition plan is ready.</p>
                </div>
                <div className="glass" style={{ padding: '1rem 1.5rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Clock size={20} color="var(--primary)" />
                    <div>
                        <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>Free Trial</div>
                        <div style={{ fontWeight: 600 }}>{trialDaysLeft} Days Remaining</div>
                    </div>
                </div>
            </header>

            <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div className="main-content">
                    <section className="card" style={{ marginBottom: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                            <h3>Current Meal Plan - {plan?.weeklyPlan[selectedDayIndex].day}</h3>
                            <Link to="/diet-report" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <FileText size={18} /> View Full Report
                            </Link>
                        </div>

                        <div className="meal-table-wrapper" style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ background: 'var(--background)', textAlign: 'left' }}>
                                        <th style={{ padding: '1rem' }}>Time</th>
                                        <th style={{ padding: '1rem' }}>Meal</th>
                                        <th style={{ padding: '1rem' }}>Items</th>
                                        <th style={{ padding: '1rem' }}>Calories</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {plan?.weeklyPlan[selectedDayIndex].meals.map((meal, idx) => (
                                        <tr key={idx} style={{ borderBottom: '1px solid var(--border)' }}>
                                            <td style={{ padding: '1.25rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>{meal.time}</td>
                                            <td style={{ padding: '1.25rem', fontWeight: 600 }}>{meal.name}</td>
                                            <td style={{ padding: '1.25rem' }}>
                                                {meal.items.map(i => i.name).join(', ')}
                                            </td>
                                            <td style={{ padding: '1.25rem' }}>{meal.totalCalories} kcal</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section className="card">
                        <h3>Weekly Rotation</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1rem', marginTop: '1.5rem' }}>
                            {plan?.weeklyPlan.map((d, i) => (
                                <div
                                    key={i}
                                    onClick={() => setSelectedDayIndex(i)}
                                    style={{
                                        textAlign: 'center',
                                        padding: '1rem',
                                        background: i === selectedDayIndex ? 'var(--primary-light)' : 'transparent',
                                        borderRadius: 'var(--radius-sm)',
                                        border: i === selectedDayIndex ? '1px solid var(--primary)' : '1px solid var(--border)',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s'
                                    }}
                                >
                                    <div style={{ fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>{d.day.substring(0, 3)}</div>
                                    <div style={{ fontSize: '0.875rem' }}>View</div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="sidebar">
                    <section className="card" style={{ marginBottom: '2rem', background: 'var(--primary)', color: 'white' }}>
                        <h4 style={{ marginBottom: '1.5rem', opacity: 0.8 }}>Daily Targets</h4>
                        <div style={{ display: 'grid', gap: '1.5rem' }}>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span>Calories</span>
                                    <span style={{ fontWeight: 700 }}>{plan?.macros.calories} kcal</span>
                                </div>
                                <div style={{ height: '8px', background: 'rgba(255,255,255,0.2)', borderRadius: '4px' }}>
                                    <div style={{ height: '100%', width: '75%', background: 'white', borderRadius: '4px' }}></div>
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', textAlign: 'center' }}>
                                <div>
                                    <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>Protein</div>
                                    <div style={{ fontWeight: 700 }}>{plan?.macros.protein}g</div>
                                </div>
                                <div>
                                    <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>Carbs</div>
                                    <div style={{ fontWeight: 700 }}>{plan?.macros.carbs}g</div>
                                </div>
                                <div>
                                    <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>Fat</div>
                                    <div style={{ fontWeight: 700 }}>{plan?.macros.fat}g</div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="card">
                        <h4 style={{ marginBottom: '1rem' }}>Medical Precautions</h4>
                        <ul style={{ listStyle: 'disc', paddingLeft: '1.25rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                            {plan?.precautions.map((p, i) => (
                                <li key={i} style={{ marginBottom: '0.75rem' }}>{p}</li>
                            ))}
                            {plan?.precautions.length === 0 && <li>No specific medical restrictions found.</li>}
                        </ul>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
