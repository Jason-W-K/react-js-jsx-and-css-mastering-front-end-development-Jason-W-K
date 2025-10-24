import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Tasks from './pages/Tasks';
import Posts from './pages/Posts';
import About from './pages/About';

function App() {
  return (
    <Layout>
      <div className="bg-white dark:bg-gray-900 text-black dark:text-white min-h-screen px-4 py-6 space-y-6 transition-colors duration-300">
        <Routes>
          <Route path="/" element={<Tasks />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Layout>
  );
}

export default App;