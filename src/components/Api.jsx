import { useEffect, useState } from 'react';

const Api = () => {
  const [posts, setPosts] = useState([]); // store api data
  const [loading, setLoading] = useState(true); // show loader
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/posts'
        );

        if (!response.ok) throw new Error("Couldn't fetch from api");

        const data = await response.json();
        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []); // runs once on mount

  if (loading) return <p>...loading</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <p>{post.id}</p>
            <p>{post.title}</p>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Api;
