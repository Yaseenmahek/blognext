import { useState } from 'react';
import { useBlog } from '../context/BlogContext';
import { categories } from '../data/sampleData';
import BlogCard from '../components/BlogCard';
import './CategoriesPage.css';

export default function CategoriesPage() {
    const { getBlogsByCategory } = useBlog();
    const [selectedCategory, setSelectedCategory] = useState(null);

    const filteredBlogs = selectedCategory ? getBlogsByCategory(selectedCategory) : [];

    return (
        <div className="page-enter section">
            <div className="container">
                <h1 className="section-title">Categories</h1>
                <p className="section-subtitle">Explore topics that interest you</p>

                <div className="categories-grid">
                    {categories.map(cat => (
                        <button
                            key={cat.name}
                            className={`category-card ${selectedCategory === cat.name ? 'active' : ''}`}
                            onClick={() => setSelectedCategory(
                                selectedCategory === cat.name ? null : cat.name
                            )}
                        >
                            <span className="cat-icon">{cat.icon}</span>
                            <h3 className="cat-name">{cat.name}</h3>
                            <p className="cat-desc">{cat.description}</p>
                            <span className="cat-count" style={{ background: cat.color + '20', color: cat.color }}>
                                {getBlogsByCategory(cat.name).length} articles
                            </span>
                        </button>
                    ))}
                </div>

                {selectedCategory && (
                    <div className="category-results">
                        <h2 className="section-title" style={{ fontSize: '1.5rem' }}>
                            {categories.find(c => c.name === selectedCategory)?.icon}{' '}
                            {selectedCategory} Articles
                        </h2>
                        <p className="section-subtitle">{filteredBlogs.length} article{filteredBlogs.length !== 1 ? 's' : ''} found</p>

                        {filteredBlogs.length > 0 ? (
                            <div className="grid-blogs">
                                {filteredBlogs.map(blog => (
                                    <BlogCard key={blog.id} blog={blog} />
                                ))}
                            </div>
                        ) : (
                            <div className="empty-state">
                                <h3>No articles yet</h3>
                                <p>Be the first to write in this category!</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
