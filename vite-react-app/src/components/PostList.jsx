import { useEffect, useState } from 'react';
import { fetchPosts } from '../api/fetchPosts';
import Card from './Card';

export default function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPosts() {
      const data = await fetchPosts();
      setPosts(data);
      setLoading(false);
    }
    loadPosts();
  }, []);

  if (loading) return <p className="text-gray-500">Loading posts...</p>;

  return (
    <Card title="Latest Posts">
      <ul className="space-y-4">
        {posts.map((post) => (
          <li key={post.id} className="border-b pb-2">
            <h3 className="font-semibold text-lg">{post.title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">{post.body}</p>
          </li>
        ))}
      </ul>
    </Card>
  );
}