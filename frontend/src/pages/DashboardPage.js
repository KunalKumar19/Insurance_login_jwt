import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const DashboardPage = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) {
        navigate('/login');
        return null;
    }

    const getRoleBadgeClass = (role) => {
        switch (role) {
            case 'ADMIN': return 'badge-admin';
            case 'CUSTOMER': return 'badge-customer';
            case 'SURVEYOR': return 'badge-surveyor';
            default: return '';
        }
    };

    return (
        <div className="dashboard-container">
            <div className="dashboard-card">
                <h1 className="auth-title">Welcome Back!</h1>
                <p className="auth-subtitle">User ID: #{user.userId || 'N/A'}</p>

                <div className={`role-badge ${getRoleBadgeClass(user.role)}`}>
                    {user.role}
                </div>

                <div style={{ marginTop: '40px' }}>
                    {user.role === 'ADMIN' && (
                        <div className="alert alert-success">
                            <strong>System Administrator Mode</strong><br />
                            You have full access to manage all insurance policies, users, and claims.
                        </div>
                    )}
                    {user.role === 'CUSTOMER' && (
                        <div className="alert alert-success">
                            <strong>Customer Portal</strong><br />
                            You can browse new policies and track your active claims.
                        </div>
                    )}
                    {user.role === 'SURVEYOR' && (
                        <div className="alert alert-success">
                            <strong>Surveyor Access</strong><br />
                            View assigned cases and upload inspection reports.
                        </div>
                    )}
                </div>

                <button className="logout-btn" onClick={handleLogout}>
                    Sign Out
                </button>
            </div>
        </div>
    );
};

export default DashboardPage;
