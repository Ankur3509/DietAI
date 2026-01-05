
import React, { useRef } from 'react';
import { storage } from '../services/storage';
import { Download, Printer, ShieldCheck } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas'; // Keeping html2canvas for simple capture usage if needed, but manual DOM best for text support
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';

const DietReport = ({ user }) => {
    const profile = storage.getProfile(user.id);
    const plan = storage.getDietPlan(user.id);
    const reportRef = useRef();

    const handleDownload = async () => {
        // Advanced PDF generation logic to prevent cutting
        const element = reportRef.current;

        // 1. Temporarily expand height
        const originalStyle = {
            height: element.style.height,
            overflow: element.style.overflow
        };
        element.style.height = 'auto';
        element.style.overflow = 'visible';

        // 2. Capture
        // Using html2canvas with better settings
        const canvas = await html2canvas(element, {
            scale: 2, // Check retina
            useCORS: true,
            scrollY: -window.scrollY, // Critical for long pages
        });

        // 3. Restore
        element.style.height = originalStyle.height;
        element.style.overflow = originalStyle.overflow;

        // 4. Generate PDF (Handle paging)
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const imgWidth = 210; // A4 width in mm
        const pageHeight = 295; // A4 height in mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width;

        let heightLeft = imgHeight;
        let position = 0;

        // First page
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;

        // Additional pages
        while (heightLeft >= 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }

        pdf.save(`DietAI-Report-${user.name.replace(' ', '-')}.pdf`);
    };

    const handlePrint = () => {
        window.print();
    };

    if (!plan) return <div className="container" style={{ padding: '4rem' }}>No plan found. Please complete the health form.</div>;

    // Chart Data Preparation
    const macroData = [
        { name: 'Protein', value: plan.macros.protein, color: '#10b981' },
        { name: 'Carbs', value: plan.macros.carbs, color: '#f59e0b' },
        { name: 'Fats', value: plan.macros.fat, color: '#ef4444' }
    ];

    // Prepare meal stats for chart
    const mealStats = plan.weeklyPlan[0].meals.map(m => ({
        name: m.name.substring(0, 5), // 'Break', 'Lunch'
        Calories: m.totalCalories
    }));

    // Get Today's Plan (Just showing Monday as typical day)
    const todayPlan = plan.weeklyPlan[0];

    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem' }} className="no-print">
                <button onClick={handleDownload} className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Download size={18} /> Download Full PDF
                </button>
                <button onClick={handlePrint} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Printer size={18} /> Print Report
                </button>
            </div>

            <div ref={reportRef} className="report-paper card" style={{ maxWidth: '900px', margin: '0 auto', padding: '4rem', boxShadow: 'none', border: '1px solid #eee', background: 'white' }}>
                {/* Header */}
                <header style={{ borderBottom: '2px solid var(--primary)', paddingBottom: '2rem', marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1 style={{ color: 'var(--primary)', margin: 0, fontSize: '2rem' }}>DietAI</h1>
                        <p style={{ margin: '0.5rem 0 0', fontWeight: 600 }}>Personalized Nutrition Assessment</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <p style={{ margin: 0, fontSize: '0.875rem' }}>Report ID: #D-{user.id.substring(0, 6)}</p>
                        <p style={{ margin: 0, fontSize: '0.875rem' }}>Date: {new Date(plan.generatedAt).toLocaleDateString()}</p>
                    </div>
                </header>

                {/* Profile Grid */}
                <section style={{ marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '1.25rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ width: '8px', height: '8px', background: 'var(--primary)', borderRadius: '50%' }}></span>
                        Patient Profile
                    </h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', background: '#f8fafc', padding: '1.5rem', borderRadius: '8px' }}>
                        <div><label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: '#64748b' }}>Name</label><p style={{ margin: '0.25rem 0', fontWeight: 600 }}>{user.name}</p></div>
                        <div><label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: '#64748b' }}>Age / Gender</label><p style={{ margin: '0.25rem 0', fontWeight: 600 }}>{profile.age} yrs / {profile.gender}</p></div>
                        <div><label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: '#64748b' }}>Weight / Height</label><p style={{ margin: '0.25rem 0', fontWeight: 600 }}>{profile.weight}kg / {profile.height}cm</p></div>
                        <div><label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: '#64748b' }}>Activity Level</label><p style={{ margin: '0.25rem 0', fontWeight: 600, textTransform: 'capitalize' }}>{profile.activityLevel.replace('_', ' ')}</p></div>
                        <div><label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: '#64748b' }}>Dietary Goal</label><p style={{ margin: '0.25rem 0', fontWeight: 600, textTransform: 'capitalize' }}>{profile.goal.replace('_', ' ')}</p></div>
                        <div><label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: '#64748b' }}>Diet Preference</label><p style={{ margin: '0.25rem 0', fontWeight: 600, textTransform: 'capitalize' }}>{profile.dietType}</p></div>
                    </div>
                </section>

                {/* Macros and Charts Row */}
                <section style={{ marginBottom: '3rem', pageBreakInside: 'avoid' }}>
                    <h2 style={{ fontSize: '1.25rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ width: '8px', height: '8px', background: 'var(--primary)', borderRadius: '50%' }}></span>
                        Nutritional Analysis
                    </h2>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                        {/* Macro Cards */}
                        <div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                                <div style={{ padding: '1rem', background: '#ffe4e6', borderRadius: '8px', textAlign: 'center' }}>
                                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#e11d48' }}>Calories</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#be123c' }}>{plan.macros.calories}</div>
                                </div>
                                <div style={{ padding: '1rem', background: '#dcfce7', borderRadius: '8px', textAlign: 'center' }}>
                                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#166534' }}>Protein</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#15803d' }}>{plan.macros.protein}g</div>
                                </div>
                                <div style={{ padding: '1rem', background: '#fef3c7', borderRadius: '8px', textAlign: 'center' }}>
                                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#b45309' }}>Carbs</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#d97706' }}>{plan.macros.carbs}g</div>
                                </div>
                                <div style={{ padding: '1rem', background: '#e0f2fe', borderRadius: '8px', textAlign: 'center' }}>
                                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#0369a1' }}>Fats</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0284c7' }}>{plan.macros.fat}g</div>
                                </div>
                            </div>
                        </div>

                        {/* Chart */}
                        <div style={{ height: '220px', border: '1px solid #f1f5f9', borderRadius: '8px', padding: '1rem' }}>
                            <p style={{ textAlign: 'center', fontSize: '0.8rem', fontWeight: 600, color: '#64748b' }}>Macro Distribution</p>
                            <ResponsiveContainer width="100%" height="90%">
                                <PieChart>
                                    <Pie
                                        data={macroData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={40}
                                        outerRadius={60}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {macroData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Legend />
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </section>

                {/* Detailed Meal Plan Table */}
                <section style={{ marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '1.25rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ width: '8px', height: '8px', background: 'var(--primary)', borderRadius: '50%' }}></span>
                        Detailed Daily Schedule
                    </h2>

                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                        <thead>
                            <tr style={{ background: '#f1f5f9', borderBottom: '2px solid #e2e8f0' }}>
                                <th style={{ padding: '1rem', textAlign: 'left', width: '15%' }}>Time</th>
                                <th style={{ padding: '1rem', textAlign: 'left', width: '35%' }}>Menu Item</th>
                                <th style={{ padding: '1rem', textAlign: 'left', width: '15%' }}>Portion</th>
                                <th style={{ padding: '1rem', textAlign: 'right', width: '10%' }}>Cal</th>
                                <th style={{ padding: '1rem', textAlign: 'right', width: '25%' }}>Macros (P/C/F)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {todayPlan.meals.map((meal, mIdx) => (
                                <React.Fragment key={mIdx}>
                                    {/* Meal Header Row */}
                                    <tr style={{ background: '#f8fafc', fontWeight: 700 }}>
                                        <td style={{ padding: '0.75rem 1rem', color: 'var(--primary)' }}>{meal.time}</td>
                                        <td colSpan="4" style={{ padding: '0.75rem 1rem', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.5px' }}>
                                            {meal.name} (Total: {meal.totalCalories} kcal)
                                        </td>
                                    </tr>

                                    {/* Items Rows */}
                                    {meal.items.map((item, iIdx) => (
                                        <tr key={`${mIdx}-${iIdx}`} style={{ borderBottom: '1px solid #e2e8f0' }}>
                                            <td style={{ padding: '0.75rem 1rem' }}></td>
                                            <td style={{ padding: '0.75rem 1rem', fontWeight: 500 }}>{item.name}</td>
                                            <td style={{ padding: '0.75rem 1rem' }}>{item.quantity}</td>
                                            <td style={{ padding: '0.75rem 1rem', textAlign: 'right', fontFamily: 'monospace' }}>{item.calories}</td>
                                            <td style={{ padding: '0.75rem 1rem', textAlign: 'right', fontSize: '0.8rem', color: '#64748b' }}>
                                                {Math.round(item.protein)}p / {Math.round(item.carbs)}c / {Math.round(item.fat)}f
                                            </td>
                                        </tr>
                                    ))}
                                </React.Fragment>
                            ))}
                        </tbody>
                    </table>
                </section>

                {/* Guidelines */}
                <section style={{ marginBottom: '3rem', pageBreakInside: 'avoid' }}>
                    <h2 style={{ fontSize: '1.25rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ width: '8px', height: '8px', background: 'var(--primary)', borderRadius: '50%' }}></span>
                        Medical Guidelines & Precautions
                    </h2>
                    <div style={{ padding: '1.5rem', background: '#fff7ed', borderLeft: '4px solid #f97316', borderRadius: '4px' }}>
                        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: '1.6' }}>
                            {plan.precautions.map((p, i) => <li key={i} style={{ marginBottom: '0.5rem' }}>{p}</li>)}
                            {plan.precautions.length === 0 && <li>Maintained standard dietary guidelines for {profile.dietType} profile.</li>}
                            <li style={{ marginTop: '0.5rem', fontWeight: 600 }}>Hydration: Drink at least 3-4 liters of water daily.</li>
                            <li>Consistency: Try to eat your meals at the specified times +/- 30 minutes.</li>
                        </ul>
                    </div>
                </section>

                {/* Footer */}
                <footer style={{ marginTop: '3rem', textAlign: 'center', borderTop: '1px solid #eee', paddingTop: '2rem', color: '#999', fontSize: '0.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <ShieldCheck size={16} />
                        <span>Scientifically Calculated Report - Valid for 30 Days</span>
                    </div>
                    <p>Generated by DietAI. This is not medical advice. Consult your physician.</p>
                </footer>
            </div>

            <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; }
          .container { max-width: 100% !important; margin: 0 !important; padding: 0 !important; }
          .report-paper { border: none !important; box-shadow: none !important; width: 100% !important; max-width: 100% !important; padding: 0 !important; }
          /* Ensure breaks happen after sections */
          section { page-break-inside: avoid; }
        }
      `}</style>
        </div>
    );
};

export default DietReport;
