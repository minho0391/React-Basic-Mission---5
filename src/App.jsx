import "./App.css";
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Posts from "./pages/Posts";
import PostDetail from "./pages/PostDetail";
import PostNew from "./pages/PostNew";
import PostEdit from "./pages/PostEdit";
import NotFound from "./pages/NotFound";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch("/data/blog.json")
      .then(res => res.json())
      .then(result => {
        setPosts(result);
        setLoaded(true);
      });
  }, []);

  function createPost(title, content) {
    const newPost = {
      id: Date.now(),
      title,
      content,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setPosts([...posts, newPost]);

    return newPost.id;
  }

  function deletePost(id) {
    setPosts(posts.filter(post => post.id !== id));
  }

  function updatePost(id, title, content) {
    setPosts(posts.map(post => (post.id === id ? { ...post, title, content } : post)));
  }

  return (
    <Routes>
      <Route path="/" element={<Layout loaded={loaded} />}>
        <Route index element={<Home posts={posts} />} />
        <Route path="posts" element={<Posts posts={posts} />} />
        <Route path="posts/new" element={<PostNew onCreate={createPost} />} />
        <Route path="posts/:id" element={<PostDetail posts={posts} onDelete={deletePost} />} />
        <Route path="posts/:id/edit" element={<PostEdit posts={posts} onUpdate={updatePost} />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
