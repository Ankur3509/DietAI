import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import HealthForm from './pages/HealthForm';
import Dashboard from './pages/Dashboard';
import DietReport from './pages/DietReport';
import Pricing from './pages/Pricing';
import Account from './pages/Account';
import TrialExpired from './pages/TrialExpired';
import Legal from './pages/Legal';
import AdminPanel from './pages/Admin';
import { storage } from './services/storage';

function App() {
  const [user, setUser] = useState(storage.getCurrentUser());

  useEffect(() => {
    const checkUser = () => {
      setUser(storage.getCurrentUser());
    };
    window.addEventListener('storage', checkUser);
    return () => window.removeEventListener('storage', checkUser);
  }, []);

  const ProtectedRoute = ({ children }) => {
    if (!user) return <Navigate to="/login" />;
    if (user.subscription_tier === 'expired') return <Navigate to="/trial-expired" />;
    return children;
  };

  return (
    <Router>
      <Navbar user={user} />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/signup" element={<Signup setUser={setUser} />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/admin" element={<AdminPanel />} />

          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard user={user} />
            </ProtectedRoute>
          } />

          <Route path="/health-form" element={
            <ProtectedRoute>
              <HealthForm user={user} />
            </ProtectedRoute>
          } />

          <Route path="/diet-report" element={
            <ProtectedRoute>
              <DietReport user={user} />
            </ProtectedRoute>
          } />

          <Route path="/account" element={
            <ProtectedRoute>
              <Account user={user} setUser={setUser} />
            </ProtectedRoute>
          } />

          <Route path="/trial-expired" element={
            user && user.subscription_tier === 'expired' ? <TrialExpired /> : <Navigate to="/" />
          } />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
