import { Link } from 'react-router-dom';
import { FiGithub, FiTwitter, FiHeart } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-inner">
                <div className="footer-brand">
                    <Link to="/" className="footer-logo">
                        <span className="logo-icon">✦</span> BlogNext
                    </Link>
                    <p className="footer-tagline">Where ideas find their voice.</p>
                </div>

                <div className="footer-links">
                    <div className="footer-col">
                        <h4>Platform</h4>
                        <Link to="/blogs">Blogs</Link>
                        <Link to="/categories">Categories</Link>
                        <Link to="/write">Write</Link>
                    </div>
                    <div className="footer-col">
                        <h4>Company</h4>
                        <Link to="/about">About</Link>
                        <Link to="/about">Careers</Link>
                        <Link to="/about">Contact</Link>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>
                        Made with <FiHeart className="heart-icon" /> by Yaseen Mahek, Amreen Neema, Sadiya Tahseen &amp; Mehtaab &copy; {new Date().getFullYear()}
                    </p>
                    <div className="footer-social">
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FiGithub /></a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><FiTwitter /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
