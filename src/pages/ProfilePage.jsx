import { Link } from 'react-router-dom';
import { FiMapPin, FiCalendar, FiUsers, FiEdit3 } from 'react-icons/fi';
import { useBlog } from '../context/BlogContext';
import BlogCard from '../components/BlogCard';
import './ProfilePage.css';

export default function ProfilePage() {
    const { user, getUserBlogs } = useBlog();
    const userBlogs = getUserBlogs();

    return (
        <div className="page-enter section">
            <div className="container">
                <div className="profile-card">
                    <div className="profile-header">
                        <div className="profile-avatar-lg">{user.avatar}</div>
                        <div className="profile-info">
                            <h1 className="profile-name">{user.name}</h1>
                            <span className="profile-username">{user.username}</span>
                            <p className="profile-bio">{user.bio}</p>
                            <div className="profile-meta">
                                <span><FiMapPin /> {user.location}</span>
                                <span><FiCalendar /> Joined {user.joinedDate}</span>
                            </div>
                            <div className="profile-stats">
                                <span><strong>{user.followers.toLocaleString()}</strong> Followers</span>
                                <span><strong>{user.following}</strong> Following</span>
                                <span><strong>{userBlogs.length}</strong> Posts</span>
                            </div>
                        </div>
                    </div>
                    <Link to="/write" className="btn btn-primary">
                        <FiEdit3 /> Write New Story
                    </Link>
                </div>

                <div className="profile-posts">
                    <h2 className="section-title" style={{ fontSize: '1.5rem' }}>My Stories</h2>
                    <p className="section-subtitle">{userBlogs.length} article{userBlogs.length !== 1 ? 's' : ''} published</p>

                    {userBlogs.length > 0 ? (
                        <div className="grid-blogs">
                            {userBlogs.map(blog => (
                                <BlogCard key={blog.id} blog={blog} />
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <h3>No stories yet</h3>
                            <p>Start writing and share your thoughts with the world!</p>
                            <Link to="/write" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                                Write Your First Story
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
