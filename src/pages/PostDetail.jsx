import { useEffect, useRef } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";

export default function PostDetail({ posts, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const isDeleting = useRef(false);

  const post = posts.find(item => item.id === Number(id));

  useEffect(() => {
    if (!post && !isDeleting.current) {
      alert("존재하지 않는 게시글입니다.");
      navigate("/not-found", { replace: true });
    }
  }, [post, navigate]);

  if (!post) {
    return null;
  }

  function handleDelete() {
    const isDelete = window.confirm("정말 삭제하시겠습니까?");

    if (isDelete) {
      const previousPage = location.state?.from || "/posts";

      isDeleting.current = true;

      navigate(previousPage, { replace: true });
      onDelete(post.id);
    }
  }

  return (
    <main>
      <h2>{post.title}</h2>
      <p>{post.createdAt}</p>
      <p>{post.content}</p>

      <Link to={`/posts/${post.id}/edit`}>수정하기</Link>
      <button onClick={handleDelete}>삭제하기</button>

      <p>
        <Link to="/posts">목록으로 돌아가기</Link>
      </p>
    </main>
  );
}
