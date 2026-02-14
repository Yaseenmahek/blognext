import { Link } from 'react-router-dom';
import { FiBookmark, FiClock, FiUser } from 'react-icons/fi';
import { useBlog } from '../context/BlogContext';
import './BlogCard.css';

export default function BlogCard({ blog }) {
    const { toggleBookmark, isBookmarked } = useBlog();
    const bookmarked = isBookmarked(blog.id);

    return (
        <article className="blog-card">
            <div className="card-cover" style={{ background: blog.gradient }}>
                {blog.image && (
                    <img src={blog.image} alt={blog.title} className="card-cover-img" />
                )}
                <span className="card-category">{blog.category}</span>
                <button
                    className={`card-bookmark ${bookmarked ? 'active' : ''}`}
                    onClick={(e) => { e.preventDefault(); toggleBookmark(blog.id); }}
                    aria-label={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
                >
                    <FiBookmark />
                </button>
            </div>
            <div className="card-body">
                <Link to={`/blog/${blog.id}`} className="card-title-link">
                    <h3 className="card-title">{blog.title}</h3>
                </Link>
                <p className="card-excerpt">{blog.excerpt}</p>
                <div className="card-footer">
                    <div className="card-author">
                        <span className="author-avatar">{blog.authorAvatar}</span>
                        <div className="author-info">
                            <span className="author-name">{blog.author}</span>
                            <span className="card-meta">
                                {blog.date} · <FiClock size={12} /> {blog.readTime}
                            </span>
                        </div>
                    </div>
                    <Link to={`/blog/${blog.id}`} className="card-read-more">
                        Read →
                    </Link>
                </div>
            </div>
        </article>
    );
}
