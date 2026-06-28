import { Link } from "react-router";

export default function Header() {
  return (
    <header className="header">
      <h1>
        <Link to="/">My Blog</Link>
      </h1>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/posts">Posts</Link>
        <Link to="/posts/new">Write Post</Link>
      </nav>
    </header>
  );
}
