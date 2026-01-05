import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Activity, User, LogOut, Menu } from 'lucide-react';
import { storage } from '../../services/storage';

const Navbar = ({ user }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        storage.logout();
        window.dispatchEvent(new Event('storage'));
        navigate('/');
    };

    return (
        <nav className="navbar glass">
            <div className="container nav-content">
                <Link to="/" className="logo">
                    <Activity size={32} color="var(--primary)" />
                    <span>DietAI</span>
                </Link>

                <div className="nav-links">
                    <Link to="/pricing">Pricing</Link>
                    {user ? (
                        <>
                            <Link to="/dashboard">Dashboard</Link>
                            <Link to="/account" className="nav-user">
                                <User size={20} />
                                <span>Account</span>
                            </Link>
                            <button onClick={handleLogout} className="btn-logout">
                                <LogOut size={20} />
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">Login</Link>
                            <Link to="/signup" className="btn btn-primary">Start Trial</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
