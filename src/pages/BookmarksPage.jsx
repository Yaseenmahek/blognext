import { Link } from 'react-router-dom';
import { FiBookmark } from 'react-icons/fi';
import { useBlog } from '../context/BlogContext';
import BlogCard from '../components/BlogCard';
import './BookmarksPage.css';

export default function BookmarksPage() {
    const { getBookmarkedBlogs } = useBlog();
    const bookmarked = getBookmarkedBlogs();

    return (
        <div className="page-enter section">
            <div className="container">
                <h1 className="section-title">Bookmarks</h1>
                <p className="section-subtitle">Your saved articles for later reading</p>

                {bookmarked.length > 0 ? (
                    <div className="grid-blogs">
                        {bookmarked.map(blog => (
                            <BlogCard key={blog.id} blog={blog} />
                        ))}
                    </div>
                ) : (
                    <div className="empty-state bookmarks-empty">
                        <FiBookmark className="empty-icon" />
                        <h3>No bookmarks yet</h3>
                        <p>Save articles you'd like to read later by clicking the bookmark icon</p>
                        <Link to="/blogs" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                            Explore Articles
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
