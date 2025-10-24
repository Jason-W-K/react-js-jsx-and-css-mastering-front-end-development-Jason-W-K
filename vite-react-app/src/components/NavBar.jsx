import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="bg-blue-700 dark:bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow">
      <h1 className="text-xl font-bold">MyApp</h1>
      <ul className="flex gap-6 items-center">
        <li><Link to="/" className="hover:underline">Tasks</Link></li>
        <li><Link to="/posts" className="hover:underline">Posts</Link></li>
        <li><Link to="/about" className="hover:underline">About</Link></li>
        <li>
          <button
            onClick={toggleTheme}
            className="bg-white dark:bg-gray-700 text-blue-700 dark:text-white px-3 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition"
          >
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </button>
        </li>
      </ul>
    </nav>
  );
}