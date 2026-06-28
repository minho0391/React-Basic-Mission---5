import { Link } from "react-router";

export default function Posts({ posts }) {
  return (
    <main>
      <h2>Posts</h2>

      {posts.map(post => (
        <article key={post.id}>
          <h3>
            <Link to={`/posts/${post.id}`} state={{ from: "/posts" }}>
              {post.title}
            </Link>
          </h3>

          <p>{post.content}</p>
        </article>
      ))}
    </main>
  );
}
