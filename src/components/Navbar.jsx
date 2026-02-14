import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiSearch, FiMenu, FiX, FiEdit3 } from 'react-icons/fi';
import { useBlog } from '../context/BlogContext';
import ThemeToggle from './ThemeToggle';
import './Navbar.css';

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { user } = useBlog();
    const navigate = useNavigate();

    const navLinks = [
        { to: '/', label: 'Home' },
        { to: '/blogs', label: 'Blogs' },
        { to: '/categories', label: 'Categories' },
        { to: '/about', label: 'About' },
    ];

    return (
        <nav className="navbar">
            <div className="navbar-inner container">
                <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
                    <span className="logo-icon">✦</span>
                    <span className="logo-text">BlogNext</span>
                </Link>

                <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
                    {navLinks.map(link => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                            onClick={() => setMenuOpen(false)}
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </div>

                <div className="navbar-actions">
                    <button className="nav-icon-btn" onClick={() => navigate('/search')} aria-label="Search">
                        <FiSearch />
                    </button>
                    <ThemeToggle />
                    <button className="btn btn-primary btn-write" onClick={() => navigate('/write')}>
                        <FiEdit3 />
                        <span>Write</span>
                    </button>
                    <Link to="/profile" className="nav-avatar" onClick={() => setMenuOpen(false)}>
                        {user.avatar}
                    </Link>
                    <button
                        className="nav-icon-btn hamburger"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Menu"
                    >
                        {menuOpen ? <FiX /> : <FiMenu />}
                    </button>
                </div>
            </div>
        </nav>
    );
}
