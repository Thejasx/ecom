import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        navigate('/login');
    };

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <nav className="navbar">
            <div className="nav-logo">
                <img src="/ktu_logo.png" alt="KTU Learning Logo" style={{ height: '40px', width: 'auto' }} onError={(e) => { e.target.style.display = 'none' }} />
                <Link to="/" style={{ color: 'white', fontWeight: '800', fontSize: '1.2rem', textDecoration: 'none' }}>KTU Learning</Link>
            </div>

            <button className="menu-toggle" onClick={toggleMenu}>
                ☰
            </button>

            <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
                {!token ? (
                    <>
                        <Link to="/login" className="nav-link" onClick={() => setIsMenuOpen(false)}>Login</Link>
                        <Link to="/signup" className="nav-link" onClick={() => setIsMenuOpen(false)}>Signup</Link>
                    </>
                ) : (
                    <>
                        {role === 'admin' && <Link to="/admin" className="nav-link" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>}
                        {role === 'user' && <Link to="/dashboard" className="nav-link" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>}
                        <Link to="/store" className="nav-link" onClick={() => setIsMenuOpen(false)}>Store</Link>
                        <button onClick={handleLogout} style={{
                            padding: '0.4rem 0.8rem',
                            fontSize: '0.9rem',
                            background: '#ea4c89',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}>
                            Logout
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
