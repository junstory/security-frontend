import { useState } from "react";
import type { Post } from "../types/Post";

interface PostFormProps {
  onPostCreated: () => void;
}

function PostForm({ onPostCreated }: PostFormProps) {
  const [title, setTitle] = useState<string>("");
  const [content, setContent] = useState<string>("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newPost: Post = { title, content };

    await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPost),
    });

    setTitle("");
    setContent("");
    onPostCreated();
  }

  return (
    <div className="form-section">
      <h2>새 글 작성</h2>
      <form onSubmit={handleSubmit} id="postForm">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="제목을 입력하세요"
          required
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="내용을 입력하세요"
          required
        />
        <button type="submit">등록</button>
      </form>
    </div>
  );
}

export default PostForm;