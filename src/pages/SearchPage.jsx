import { useState } from 'react';
import { useBlog } from '../context/BlogContext';
import BlogCard from '../components/BlogCard';
import SearchBar from '../components/SearchBar';
import { FiSearch } from 'react-icons/fi';
import './SearchPage.css';

export default function SearchPage() {
    const { searchBlogs } = useBlog();
    const [query, setQuery] = useState('');

    const results = query.trim() ? searchBlogs(query) : [];

    return (
        <div className="page-enter section">
            <div className="container">
                <div className="search-header">
                    <h1 className="section-title">Search</h1>
                    <p className="section-subtitle">Find articles, topics, and authors</p>
                    <SearchBar value={query} onChange={setQuery} placeholder="Type to search articles..." />
                </div>

                {query.trim() ? (
                    <>
                        <p className="search-count">
                            {results.length} result{results.length !== 1 ? 's' : ''} for "<strong>{query}</strong>"
                        </p>
                        {results.length > 0 ? (
                            <div className="grid-blogs">
                                {results.map(blog => (
                                    <BlogCard key={blog.id} blog={blog} />
                                ))}
                            </div>
                        ) : (
                            <div className="empty-state">
                                <h3>No results found</h3>
                                <p>Try searching with different keywords</p>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="search-empty">
                        <FiSearch className="search-empty-icon" />
                        <h3>Start typing to search</h3>
                        <p>Search by title, description, category, or author name</p>
                    </div>
                )}
            </div>
        </div>
    );
}
