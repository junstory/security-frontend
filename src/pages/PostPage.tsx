import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import type { Post } from "../types/Post";

function PostPage() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchPost() {
      const res = await fetch(`/api/posts/${id}`);
      const data = await res.json();
      setPost(data);
    }
    fetchPost();
  }, [id]);

  async function deletePost() {
    if (confirm("정말 삭제하시겠습니까?")) {
      await fetch(`/api/posts/${id}`, { method: "DELETE" });
      navigate("/");
    }
  }

  async function editPost() {
    if (!post) return;
    const newTitle = prompt("새 제목:", post.title);
    const newContent = prompt("새 내용:", post.content);

    if (newTitle && newContent) {
      await fetch(`/api/posts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle, content: newContent }),
      });
      setPost({ ...post, title: newTitle, content: newContent });
    }
  }

  if (!post) return <p>로딩 중...</p>;

  return (
    <div className="post-detail">
      <h1>{post.title}</h1>
      
      <div dangerouslySetInnerHTML={{ __html: post.content }} />
      

      <div className="action-buttons">
        <button className="edit-btn" onClick={editPost}>수정</button>
        <button className="delete-btn" onClick={deletePost}>삭제</button>
      </div>

      <Link to="/" className="back-link">← 목록으로</Link>
    </div>
  );
}

export default PostPage;