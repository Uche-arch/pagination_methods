import { useEffect, useState } from "react";
import "../App.css";


const LIMIT = 5;

export default function CursorPagination() {
  const [posts, setPosts] = useState([]);
  const [cursor, setCursor] = useState(1); // ID of last loaded post
  const [loading, setLoading] = useState(false);


  // Load more posts
  const loadMore = () => {
    setLoading(true);
    fetch(
      `https://jsonplaceholder.typicode.com/posts?id_gte=${cursor}&_limit=${LIMIT}`
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.length === 0) return;
        setPosts((prev) => [...prev, ...data]);
        const lastId = data[data.length - 1].id;
        setCursor(lastId + 1);
      })
      .finally(() => setLoading(false));
  };

  // Load first batch on mount
  useEffect(() => {
    loadMore();
    // eslint-disable-next-line
  }, []);

  return (
    <div className="page">
      <div className="card">
        <h2>Cursor Pagination (Infinite Scroll)</h2>
        <p style={{ fontStyle: "italic", color: "#555" }}>
          This method continues from where you stopped.
          <br /> You see some items, then click “Load More”, it
          shows the next items after the last one you saw. <br /> Example: reading a
          feed, you see posts 1–5, then load more, shows 6–10, and so on.
        </p>

        {posts.map((post) => (
          <p key={post.id}>
            {post.id}. {post.title}
          </p>
        ))}

        <div className="actions">
          <button onClick={loadMore} disabled={loading}>
            {loading ? "Loading..." : "Load More"}
          </button>
        </div>
      </div>
    </div>
  );
}
