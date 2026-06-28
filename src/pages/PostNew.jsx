import { useState } from "react";
import { useNavigate } from "react-router";

export default function PostNew({ onCreate }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    const newPostId = onCreate(title, content);

    navigate(`/posts/${newPostId}`);
  }

  return (
    <main>
      <h2>글 작성</h2>

      <form onSubmit={handleSubmit}>
        <p>
          <input
            type="text"
            placeholder="제목"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
        </p>

        <p>
          <textarea placeholder="내용" value={content} onChange={e => setContent(e.target.value)} />
        </p>

        <button type="submit">등록하기</button>
      </form>
    </main>
  );
}
