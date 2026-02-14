import { FiSun, FiMoon } from 'react-icons/fi';
import { useBlog } from '../context/BlogContext';
import './ThemeToggle.css';

export default function ThemeToggle() {
    const { theme, toggleTheme } = useBlog();

    return (
        <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
            <span className={`toggle-icon ${theme === 'light' ? 'visible' : ''}`}>
                <FiMoon />
            </span>
            <span className={`toggle-icon ${theme === 'dark' ? 'visible' : ''}`}>
                <FiSun />
            </span>
        </button>
    );
}
