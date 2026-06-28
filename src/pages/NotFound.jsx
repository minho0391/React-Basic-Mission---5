import { Link } from "react-router";

export default function NotFound() {
  return (
    <main>
      <h2>존재하지 않는 페이지입니다.</h2>
      <Link to="/">Home으로 돌아가기</Link>
    </main>
  );
}
