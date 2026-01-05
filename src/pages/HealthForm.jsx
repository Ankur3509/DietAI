import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { storage } from '../services/storage';
import { generatePlan } from '../services/dietEngine';

const HealthForm = ({ user }) => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        age: '',
        gender: 'male',
        height: '',
        weight: '',
        activityLevel: 'sedentary',
        goal: 'maintenance',
        dietType: 'vegetarian',
        mealsPerDay: '3',
        conditions: [],
        allergies: [],
        likes: '',
        dislikes: '',
        budget: 'medium'
    });

    const navigate = useNavigate();

    const handleNext = () => setStep(s => s + 1);
    const handleBack = () => setStep(s => s - 1);

    const toggleCondition = (cond) => {
        setFormData(prev => ({
            ...prev,
            conditions: prev.conditions.includes(cond)
                ? prev.conditions.filter(c => c !== cond)
                : [...prev.conditions, cond]
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const finalData = {
            ...formData,
            age: parseInt(formData.age),
            height: parseInt(formData.height),
            weight: parseInt(formData.weight),
            mealsPerDay: parseInt(formData.mealsPerDay)
        };
        // Save profile
        storage.updateProfile(user.id, finalData);
        // Generate diet
        const plan = generatePlan(finalData);
        storage.saveDietPlan(user.id, plan);
        navigate('/dashboard');
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                        <h3 style={{ marginBottom: '2rem' }}>Physical Information</h3>
                        <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                            <div className="form-group">
                                <label>Age (years)</label>
                                <input type="number" className="form-input" required value={formData.age} onChange={e => setFormData({ ...formData, age: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label>Gender</label>
                                <select className="form-input" value={formData.gender} onChange={e => setFormData({ ...formData, gender: e.target.value })}>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Height (cm)</label>
                                <input type="number" className="form-input" required value={formData.height} onChange={e => setFormData({ ...formData, height: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label>Weight (kg)</label>
                                <input type="number" className="form-input" required value={formData.weight} onChange={e => setFormData({ ...formData, weight: e.target.value })} />
                            </div>
                        </div>
                    </motion.div>
                );
            case 2:
                return (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                        <h3 style={{ marginBottom: '2rem' }}>Activity & Goals</h3>
                        <div className="form-group">
                            <label>Activity Level</label>
                            <select className="form-input" value={formData.activityLevel} onChange={e => setFormData({ ...formData, activityLevel: e.target.value })}>
                                <option value="sedentary">Sedentary (Little to no exercise)</option>
                                <option value="lightly_active">Lightly Active (1-3 days/week)</option>
                                <option value="moderately_active">Moderately Active (3-5 days/week)</option>
                                <option value="very_active">Very Active (6-7 days/week)</option>
                                <option value="extra_active">Extra Active (Hard exercise/Physical job)</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Goal</label>
                            <select className="form-input" value={formData.goal} onChange={e => setFormData({ ...formData, goal: e.target.value })}>
                                <option value="fat_loss">Fat Loss</option>
                                <option value="maintenance">Maintenance</option>
                                <option value="muscle_gain">Muscle Gain</option>
                            </select>
                        </div>
                    </motion.div>
                );
            case 3:
                return (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                        <h3 style={{ marginBottom: '2rem' }}>Dietary Preferences</h3>
                        <div className="form-group">
                            <label>Diet Type</label>
                            <select className="form-input" value={formData.dietType} onChange={e => setFormData({ ...formData, dietType: e.target.value })}>
                                <option value="vegetarian">Vegetarian</option>
                                <option value="non_vegetarian">Non-Vegetarian</option>
                                <option value="vegan">Vegan</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Meals Per Day</label>
                            <input type="number" className="form-input" value={formData.mealsPerDay} onChange={e => setFormData({ ...formData, mealsPerDay: e.target.value })} min="2" max="6" />
                        </div>
                    </motion.div>
                );
            case 4:
                return (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                        <h3 style={{ marginBottom: '2rem' }}>Medical Conditions</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            {['diabetes', 'bp', 'thyroid', 'pcos', 'none'].map((cond) => (
                                <button
                                    key={cond}
                                    type="button"
                                    className={`btn ${formData.conditions.includes(cond) ? 'btn-primary' : 'btn-outline'}`}
                                    style={{ textTransform: 'capitalize' }}
                                    onClick={() => toggleCondition(cond)}
                                >
                                    {cond}
                                </button>
                            ))}
                        </div>
                        <div className="form-group" style={{ marginTop: '2rem' }}>
                            <label>Allergies (comma separated)</label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="e.g. peanuts, shellfish"
                                value={formData.allergies.join(', ')}
                                onChange={e => setFormData({ ...formData, allergies: e.target.value.split(',').map(s => s.trim()) })}
                            />
                        </div>
                    </motion.div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="container" style={{ maxWidth: '800px', margin: '4rem auto' }}>
            <div className="card">
                <div className="wizard-steps">
                    {[1, 2, 3, 4].map(s => (
                        <div key={s} className={`step-item ${s === step ? 'active' : s < step ? 'completed' : ''}`}>
                            {s < step ? <Check size={20} /> : s}
                        </div>
                    ))}
                </div>

                <form onSubmit={handleSubmit}>
                    <AnimatePresence mode="wait">
                        {renderStep()}
                    </AnimatePresence>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3rem' }}>
                        {step > 1 && (
                            <button type="button" onClick={handleBack} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <ArrowLeft size={18} /> Back
                            </button>
                        )}
                        {step < 4 ? (
                            <button type="button" onClick={handleNext} className="btn btn-primary" style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                Next <ArrowRight size={18} />
                            </button>
                        ) : (
                            <button type="submit" className="btn btn-primary" style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                Generate My Plan <Check size={18} />
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default HealthForm;
