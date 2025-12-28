import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <h1 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '1rem' }}>Welcome to KTU Platform</h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                Your one-stop destination for all study materials, question papers, and video lectures.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                <Link to="/store" className="btn-primary bg-gradient" style={{ textDecoration: 'none', color: 'white' }}>Browse Store</Link>
                <Link to="/login" className="btn-primary" style={{ textDecoration: 'none' }}>Login</Link>
            </div>
        </div>
    );
};

export default Home;
