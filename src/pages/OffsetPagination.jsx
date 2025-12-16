import { useEffect, useState } from "react";
import "../App.css"

const LIMIT = 5;
const TOTAL_POSTS = 100; // JSONPlaceholder has 100 posts
const TOTAL_PAGES = TOTAL_POSTS / LIMIT;

export default function OffsetPagination() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);


  useEffect(() => {
    fetch(
      `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${LIMIT}`
    )
      .then((res) => res.json())
      .then((data) => setPosts(data));
  }, [page]);

  // Generate visible page numbers (window of 5)
  const getPageNumbers = () => {
    let start = Math.max(1, page - 2);
    let end = Math.min(TOTAL_PAGES, start + 2);

    // Adjust start if at the end
    start = Math.max(1, end - 2);

    const numbers = [];
    for (let i = start; i <= end; i++) {
      numbers.push(i);
    }
    return numbers;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="page">
      <div className="card">
        <h2>Offset Pagination</h2>
        <p style={{ fontStyle: "italic", color: "#555" }}>
          This method slices data into pages and shows the items for the
          selected page. <br /> Example: imagine 10 folders with 5 files inside
          each. You only see the files in the folder you open. Click a different
          page → shows the next “folder” of items.
        </p>

        {posts.map((post) => (
          <p key={post.id}>
            {post.id}. {post.title}
          </p>
        ))}

        <div className="actions">
          <button onClick={() => setPage(page - 1)} disabled={page === 1}>
            Prev
          </button>

          {pageNumbers.map((num) => (
            <button
              key={num}
              onClick={() => setPage(num)}
              disabled={num === page}
            >
              {num}
            </button>
          ))}

          <button
            onClick={() => setPage(page + 1)}
            disabled={page === TOTAL_PAGES}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
