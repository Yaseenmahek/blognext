import { FiEdit3, FiBookmark, FiSearch, FiMoon, FiSmartphone, FiLayers } from 'react-icons/fi';
import './AboutPage.css';

const features = [
    { icon: <FiEdit3 />, title: 'Rich Editor', desc: 'Write and format your stories with a powerful rich text editor' },
    { icon: <FiBookmark />, title: 'Bookmarks', desc: 'Save your favorite articles and read them anytime, anywhere' },
    { icon: <FiSearch />, title: 'Smart Search', desc: 'Find articles instantly by title, category, or author name' },
    { icon: <FiMoon />, title: 'Dark Mode', desc: 'Enjoy comfortable reading with light and dark theme support' },
    { icon: <FiSmartphone />, title: 'Responsive', desc: 'Beautiful experience on every device — mobile, tablet, and desktop' },
    { icon: <FiLayers />, title: 'Categories', desc: 'Discover content organized by topics that interest you most' },
];

const team = [
    { name: 'Yaseen Mahek', initials: 'YM', role: 'Full-Stack Developer', color: '#3b82f6', photo: '/team/yaseen mahek.jpeg' },
    { name: 'Amreen Neema', initials: 'AN', role: 'Frontend Developer', color: '#8b5cf6', photo: '/team/amreen.jpeg' },
    { name: 'Sadiya Tahseen', initials: 'ST', role: 'UI/UX Designer', color: '#ec4899', photo: '/team/sadiya tahseen.jpeg' },
    { name: 'Mehtaab', initials: 'M', role: 'Backend Developer', color: '#10b981', photo: '/team/mehtaab.jpeg' },
];

export default function AboutPage() {
    return (
        <div className="page-enter">
            <section className="about-hero">
                <div className="container about-hero-content">
                    <h1 className="about-title">About BlogNext</h1>
                    <p className="about-subtitle">
                        BlogNext is a modern blogging platform built for writers, thinkers, and creators.
                        Our mission is to give every voice a home and make sharing knowledge effortless.
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <h2 className="section-title" style={{ textAlign: 'center' }}>Platform Features</h2>
                    <p className="section-subtitle" style={{ textAlign: 'center' }}>
                        Everything you need for a premium reading and writing experience
                    </p>
                    <div className="features-grid">
                        {features.map((f, i) => (
                            <div key={i} className="feature-card">
                                <div className="feature-icon">{f.icon}</div>
                                <h3 className="feature-title">{f.title}</h3>
                                <p className="feature-desc">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section team-section-bg">
                <div className="container">
                    <h2 className="section-title" style={{ textAlign: 'center' }}>Meet the Team</h2>
                    <p className="section-subtitle" style={{ textAlign: 'center' }}>
                        The people behind BlogNext
                    </p>
                    <div className="team-grid">
                        {team.map((member, i) => (
                            <div key={i} className="team-card">
                                {member.photo ? (
                                    <img src={member.photo} alt={member.name} className="team-avatar-img" />
                                ) : (
                                    <div className="team-avatar" style={{ background: member.color }}>
                                        {member.initials}
                                    </div>
                                )}
                                <h3 className="team-name">{member.name}</h3>
                                <p className="team-role">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section about-mission">
                <div className="container about-mission-content">
                    <h2 className="section-title">Our Mission</h2>
                    <p>
                        We believe that everyone has a story worth telling. BlogNext provides a distraction-free
                        environment where writers can focus on what matters — their words. Whether you're a
                        seasoned blogger or writing your first post, BlogNext makes it easy to publish, share,
                        and connect with readers who care.
                    </p>
                    <p>
                        Built with React and modern web technologies, BlogNext delivers a fast, accessible,
                        and beautiful experience across all devices. We're committed to keeping the platform
                        open, clean, and focused on the content that matters.
                    </p>
                </div>
            </section>
        </div>
    );
}
