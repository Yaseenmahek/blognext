import { useState } from 'react';
import { useBlog } from '../context/BlogContext';
import BlogCard from '../components/BlogCard';
import { categories } from '../data/sampleData';
import './BlogsPage.css';

export default function BlogsPage() {
    const { blogs } = useBlog();
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredBlogs = activeCategory === 'All'
        ? blogs
        : blogs.filter(b => b.category === activeCategory);

    return (
        <div className="page-enter section">
            <div className="container">
                <h1 className="section-title">All Articles</h1>
                <p className="section-subtitle">Browse through our collection of stories and insights</p>

                <div className="filter-tabs">
                    <button
                        className={`filter-tab ${activeCategory === 'All' ? 'active' : ''}`}
                        onClick={() => setActiveCategory('All')}
                    >
                        All
                    </button>
                    {categories.map(cat => (
                        <button
                            key={cat.name}
                            className={`filter-tab ${activeCategory === cat.name ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat.name)}
                        >
                            {cat.icon} {cat.name}
                        </button>
                    ))}
                </div>

                {filteredBlogs.length > 0 ? (
                    <div className="grid-blogs">
                        {filteredBlogs.map(blog => (
                            <BlogCard key={blog.id} blog={blog} />
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <h3>No articles found</h3>
                        <p>No articles in this category yet. Check back soon!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
