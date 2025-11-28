import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Post } from "../types/Post";
import PostForm from "../components/PostForm";

function HomePage() {
  const [posts, setPosts] = useState<Post[]>([]);

  async function loadPosts() {
    const res = await fetch("/api/posts");
    const data = await res.json();
    setPosts(data);
  }

  async function deletePost(id: number) {
    if (confirm("정말 삭제하시겠습니까?")) {
      await fetch(`/api/posts/${id}`, { method: "DELETE" });
      loadPosts();
    }
  }

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <>
      <PostForm onPostCreated={loadPosts} />

      <section className="list-section">
        <h2>게시글 목록</h2>
        <ul className="post-list">
          {posts.map((p) => (
            <li key={p.id}>
              <Link to={`/post/${p.id}`}>{p.title}</Link>
              <button className="delete-btn" onClick={() => deletePost(p.id!)}>
                삭제
              </button>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default HomePage;