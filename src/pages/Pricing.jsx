import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Info } from 'lucide-react';

const Pricing = () => {
    const navigate = useNavigate();

    const handlePlanClick = (plan) => {
        if (plan.name === 'Basic') {
            navigate('/signup');
        } else {
            alert(`You have been added to the waitlist for the ${plan.name} plan! We will notify you when it launches.`);
        }
    };
    const plans = [
        {
            name: 'Basic',
            price: 'Free',
            period: '30 Days',
            features: ['Personalized Diet Plan', '1 Meal Plan Rotation', 'Calorie & Macro Tracking', 'PDF Report Export'],
            cta: 'Start Trial',
            highlight: false
        },
        {
            name: 'Pro',
            price: 'Coming Soon',
            period: '',
            features: ['Everything in Basic', 'Weekly Flavor Variations', 'Grocery List Generator', 'Disease-Specific Adjustments', 'Priority Support'],
            cta: 'Notify Me',
            highlight: true
        },
        {
            name: 'Premium',
            price: 'Coming Soon',
            period: '',
            features: ['Everything in Pro', 'Custom Meal Swaps', 'Budget-Based Optimization', 'Direct Nutritionist Chat', 'Family Account (Up to 4)'],
            cta: 'Notify Me',
            highlight: false
        }
    ];

    return (
        <div className="container" style={{ padding: '6rem 1rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Simple, Science-Based Pricing</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem' }}>Start with a 100% free 30-day trial. No credit card required.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
                {plans.map((plan, i) => (
                    <div key={i} className={`card ${plan.highlight ? 'glass' : ''}`} style={{
                        display: 'flex',
                        flexDirection: 'column',
                        border: plan.highlight ? '2px solid var(--primary)' : '1px solid var(--border)',
                        position: 'relative',
                        transform: plan.highlight ? 'scale(1.05)' : 'none',
                        zIndex: plan.highlight ? 10 : 1
                    }}>
                        {plan.highlight && (
                            <div style={{
                                position: 'absolute',
                                top: '-15px',
                                left: '50%',
                                transform: 'translateX(-50%)',
                                background: 'var(--primary)',
                                color: 'white',
                                padding: '0.25rem 1rem',
                                borderRadius: '20px',
                                fontSize: '0.75rem',
                                fontWeight: 800
                            }}>
                                MOST POPULAR
                            </div>
                        )}
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{plan.name}</h3>
                        <div style={{ marginBottom: '2rem' }}>
                            <span style={{ fontSize: '2.5rem', fontWeight: 800 }}>{plan.price}</span>
                            <span style={{ color: 'var(--text-muted)' }}>{plan.period}</span>
                        </div>

                        <ul style={{ marginBottom: '3rem', flex: 1 }}>
                            {plan.features.map((f, j) => (
                                <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                    <Check size={18} color="var(--accent)" />
                                    {f}
                                </li>
                            ))}
                        </ul>

                        <button
                            className={`btn ${plan.highlight ? 'btn-primary' : 'btn-outline'}`}
                            disabled={plan.cta === 'Notify Me' && plan.name !== 'Basic' && false} // Enable click for Notify Me
                            onClick={() => handlePlanClick(plan)}
                            style={{ width: '100%' }}
                        >
                            {plan.cta}
                        </button>

                        {plan.cta === 'Coming Soon' && (
                            <p style={{ fontSize: '0.75rem', textAlign: 'center', marginTop: '1rem', color: 'var(--text-muted)' }}>
                                <Info size={12} /> Payments not enabled yet.
                            </p>
                        )}
                    </div>
                ))}
            </div>

            <div className="card glass" style={{ marginTop: '6rem', textAlign: 'center', padding: '3rem' }}>
                <h3>Need a custom plan for your clinic?</h3>
                <p style={{ color: 'var(--text-muted)', margin: '1rem 0 1.5rem' }}>Contact us for enterprise solutions and API access.</p>
                <button className="btn btn-outline">Notify Me On Launch</button>
            </div>
        </div>
    );
};

export default Pricing;
