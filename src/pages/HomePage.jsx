import { Link } from 'react-router-dom';
import { FiArrowRight, FiEdit3, FiTrendingUp } from 'react-icons/fi';
import { useBlog } from '../context/BlogContext';
import BlogCard from '../components/BlogCard';
import './HomePage.css';

export default function HomePage() {
    const { blogs } = useBlog();
    const featured = blogs.slice(0, 3);

    return (
        <div className="page-enter">
            {/* Hero */}
            <section className="hero">
                <div className="hero-bg-shapes">
                    <div className="shape shape-1"></div>
                    <div className="shape shape-2"></div>
                    <div className="shape shape-3"></div>
                </div>
                <div className="container hero-content">
                    <span className="hero-badge">
                        <FiTrendingUp /> Trending Now
                    </span>
                    <h1 className="hero-title">
                        Where Great Ideas<br />
                        <span className="hero-accent">Find Their Voice</span>
                    </h1>
                    <p className="hero-subtitle">
                        Discover stories, thinking, and expertise from writers on any topic.
                        Join a community of curious minds.
                    </p>
                    <div className="hero-actions">
                        <Link to="/blogs" className="btn btn-primary btn-lg">
                            Start Reading <FiArrowRight />
                        </Link>
                        <Link to="/write" className="btn btn-outline btn-lg">
                            <FiEdit3 /> Write a Story
                        </Link>
                    </div>
                    <div className="hero-stats">
                        <div className="stat">
                            <span className="stat-num">10K+</span>
                            <span className="stat-label">Articles</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat">
                            <span className="stat-num">5K+</span>
                            <span className="stat-label">Writers</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat">
                            <span className="stat-num">50K+</span>
                            <span className="stat-label">Readers</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <div>
                            <h2 className="section-title">Featured Stories</h2>
                            <p className="section-subtitle">Handpicked articles from our community</p>
                        </div>
                        <Link to="/blogs" className="btn btn-outline">
                            View All <FiArrowRight />
                        </Link>
                    </div>
                    <div className="grid-blogs">
                        {featured.map(blog => (
                            <BlogCard key={blog.id} blog={blog} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="cta-section">
                <div className="container cta-inner">
                    <h2 className="cta-title">Ready to Share Your Story?</h2>
                    <p className="cta-text">
                        Join thousands of writers who share their ideas, knowledge, and stories with the world.
                    </p>
                    <Link to="/write" className="btn btn-primary btn-lg">
                        <FiEdit3 /> Start Writing Today
                    </Link>
                </div>
            </section>
        </div>
    );
}
