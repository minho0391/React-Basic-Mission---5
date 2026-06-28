import { useState } from "react";
import { useNavigate, useParams } from "react-router";

export default function PostEdit({ posts, onUpdate }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const post = posts.find(item => item.id === Number(id));

  const [title, setTitle] = useState(post ? post.title : "");
  const [content, setContent] = useState(post ? post.content : "");

  if (!post) {
    return <p>존재하지 않는 게시글입니다.</p>;
  }

  function handleSubmit(e) {
    e.preventDefault();

    onUpdate(post.id, title, content);

    navigate(`/posts/${post.id}`);
  }

  return (
    <main>
      <h2>글 수정</h2>

      <form onSubmit={handleSubmit}>
        <p>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} />
        </p>

        <p>
          <textarea value={content} onChange={e => setContent(e.target.value)} />
        </p>

        <button type="submit">수정 완료</button>
      </form>
    </main>
  );
}
