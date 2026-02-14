import { createContext, useContext, useState, useEffect } from 'react';
import { sampleBlogs, userProfile } from '../data/sampleData';

const BlogContext = createContext();

export function BlogProvider({ children }) {
    const [blogs, setBlogs] = useState(() => {
        const saved = localStorage.getItem('inkwell-blogs');
        if (saved) {
            const parsed = JSON.parse(saved);
            // Merge any new fields (like image) from sampleData into cached blogs
            return parsed.map(blog => {
                const sample = sampleBlogs.find(s => s.id === blog.id);
                return sample ? { ...sample, ...blog, image: sample.image } : blog;
            });
        }
        return sampleBlogs;
    });

    const [bookmarks, setBookmarks] = useState(() => {
        const saved = localStorage.getItem('inkwell-bookmarks');
        return saved ? JSON.parse(saved) : [];
    });

    const [theme, setTheme] = useState(() => {
        return localStorage.getItem('inkwell-theme') || 'light';
    });

    const [searchQuery, setSearchQuery] = useState('');
    const [user] = useState(userProfile);

    // Apply theme to document
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('inkwell-theme', theme);
    }, [theme]);

    // Persist blogs
    useEffect(() => {
        localStorage.setItem('inkwell-blogs', JSON.stringify(blogs));
    }, [blogs]);

    // Persist bookmarks
    useEffect(() => {
        localStorage.setItem('inkwell-bookmarks', JSON.stringify(bookmarks));
    }, [bookmarks]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    const addBlog = (blog) => {
        const newBlog = {
            ...blog,
            id: Date.now(),
            author: user.name,
            authorAvatar: user.avatar,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            readTime: `${Math.max(1, Math.ceil(blog.content.replace(/<[^>]*>/g, '').split(' ').length / 200))} min read`,
            gradient: `linear-gradient(135deg, hsl(${Math.random() * 360}, 70%, 60%) 0%, hsl(${Math.random() * 360}, 70%, 70%) 100%)`
        };
        setBlogs(prev => [newBlog, ...prev]);
        return newBlog.id;
    };

    const toggleBookmark = (blogId) => {
        setBookmarks(prev =>
            prev.includes(blogId)
                ? prev.filter(id => id !== blogId)
                : [...prev, blogId]
        );
    };

    const isBookmarked = (blogId) => bookmarks.includes(blogId);

    const searchBlogs = (query) => {
        if (!query.trim()) return blogs;
        const lower = query.toLowerCase();
        return blogs.filter(blog =>
            blog.title.toLowerCase().includes(lower) ||
            blog.excerpt.toLowerCase().includes(lower) ||
            blog.category.toLowerCase().includes(lower) ||
            blog.author.toLowerCase().includes(lower)
        );
    };

    const getBlogsByCategory = (category) => {
        if (!category || category === 'All') return blogs;
        return blogs.filter(blog => blog.category === category);
    };

    const getBookmarkedBlogs = () => {
        return blogs.filter(blog => bookmarks.includes(blog.id));
    };

    const getUserBlogs = () => {
        return blogs.filter(blog => blog.author === user.name);
    };

    const value = {
        blogs,
        bookmarks,
        theme,
        searchQuery,
        user,
        setSearchQuery,
        toggleTheme,
        addBlog,
        toggleBookmark,
        isBookmarked,
        searchBlogs,
        getBlogsByCategory,
        getBookmarkedBlogs,
        getUserBlogs
    };

    return (
        <BlogContext.Provider value={value}>
            {children}
        </BlogContext.Provider>
    );
}

export function useBlog() {
    const context = useContext(BlogContext);
    if (!context) {
        throw new Error('useBlog must be used within a BlogProvider');
    }
    return context;
}
