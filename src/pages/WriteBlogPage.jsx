import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { FiSend } from 'react-icons/fi';
import { useBlog } from '../context/BlogContext';
import { categories } from '../data/sampleData';
import './WriteBlogPage.css';

const modules = {
    toolbar: [
        [{ header: [1, 2, 3, false] }],
        ['bold', 'italic', 'underline', 'strike'],
        [{ list: 'ordered' }, { list: 'bullet' }],
        ['blockquote', 'code-block'],
        ['link'],
        ['clean'],
    ],
};

export default function WriteBlogPage() {
    const { addBlog } = useBlog();
    const navigate = useNavigate();

    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('');
    const [content, setContent] = useState('');
    const [excerpt, setExcerpt] = useState('');
    const [error, setError] = useState('');

    const handlePublish = () => {
        if (!title.trim() || !category || !content.trim() || content === '<p><br></p>') {
            setError('Please fill in all fields before publishing.');
            return;
        }
        setError('');

        const autoExcerpt = excerpt.trim()
            ? excerpt
            : content.replace(/<[^>]*>/g, '').substring(0, 150) + '...';

        const newId = addBlog({ title, category, content, excerpt: autoExcerpt });
        navigate(`/blog/${newId}`);
    };

    return (
        <div className="page-enter section">
            <div className="container write-container">
                <h1 className="section-title">Write a Story</h1>
                <p className="section-subtitle">Share your ideas with the world</p>

                {error && <div className="write-error">{error}</div>}

                <div className="write-form">
                    <div className="form-group">
                        <label htmlFor="title">Title</label>
                        <input
                            id="title"
                            type="text"
                            placeholder="Enter your article title..."
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="category">Category</label>
                            <select
                                id="category"
                                value={category}
                                onChange={e => setCategory(e.target.value)}
                            >
                                <option value="">Select a category</option>
                                {categories.map(cat => (
                                    <option key={cat.name} value={cat.name}>{cat.icon} {cat.name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="excerpt">Short Description (optional)</label>
                            <input
                                id="excerpt"
                                type="text"
                                placeholder="Brief description of your article..."
                                value={excerpt}
                                onChange={e => setExcerpt(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Content</label>
                        <ReactQuill
                            theme="snow"
                            value={content}
                            onChange={setContent}
                            modules={modules}
                            placeholder="Write your story..."
                        />
                    </div>

                    <button className="btn btn-primary btn-publish" onClick={handlePublish}>
                        <FiSend /> Publish Story
                    </button>
                </div>
            </div>
        </div>
    );
}
