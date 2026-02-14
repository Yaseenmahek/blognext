import { useParams, Link, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiBookmark, FiClock, FiCalendar, FiTag } from 'react-icons/fi';
import { useBlog } from '../context/BlogContext';
import './BlogDetailPage.css';

export default function BlogDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { blogs, toggleBookmark, isBookmarked } = useBlog();

    const blog = blogs.find(b => b.id === Number(id));

    if (!blog) {
        return (
            <div className="page-enter section">
                <div className="container empty-state">
                    <h3>Article not found</h3>
                    <p>The article you're looking for doesn't exist.</p>
                    <Link to="/blogs" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                        Browse Articles
                    </Link>
                </div>
            </div>
        );
    }

    const bookmarked = isBookmarked(blog.id);

    return (
        <div className="page-enter">
            <div className="detail-cover" style={{ background: blog.gradient }}>
                {blog.image && (
                    <img src={blog.image} alt={blog.title} className="detail-cover-img" />
                )}
                <div className="container detail-cover-inner">
                    <button className="btn-back" onClick={() => navigate(-1)}>
                        <FiArrowLeft /> Back
                    </button>
                </div>
            </div>

            <article className="detail-article">
                <div className="container detail-container">
                    <div className="detail-meta-bar">
                        <span className="detail-category"><FiTag /> {blog.category}</span>
                        <span className="detail-date"><FiCalendar /> {blog.date}</span>
                        <span className="detail-read"><FiClock /> {blog.readTime}</span>
                    </div>

                    <h1 className="detail-title">{blog.title}</h1>

                    <div className="detail-author-row">
                        <div className="detail-author">
                            <span className="author-avatar-lg">{blog.authorAvatar}</span>
                            <div>
                                <span className="detail-author-name">{blog.author}</span>
                                <span className="detail-author-sub">Published on {blog.date}</span>
                            </div>
                        </div>
                        <button
                            className={`btn-bookmark ${bookmarked ? 'active' : ''}`}
                            onClick={() => toggleBookmark(blog.id)}
                        >
                            <FiBookmark />
                            {bookmarked ? 'Bookmarked' : 'Bookmark'}
                        </button>
                    </div>

                    <div
                        className="detail-content"
                        dangerouslySetInnerHTML={{ __html: blog.content }}
                    />
                </div>
            </article>
        </div>
    );
}
