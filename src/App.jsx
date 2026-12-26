/** @format */

import { useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Posts from "./pages/Posts";
import PostDetail from "./pages/PostDetail";
import { postsData } from "./data/posts";

export default function App() {
  const [page, setPage] = useState("home"); // "home" | "posts" | "detail"
  const [selectedPostId, setSelectedPostId] = useState(postsData[0].id);

  const selectedPost = useMemo(
    () => postsData.find((p) => p.id === selectedPostId) || postsData[0],
    [selectedPostId],
  );

  const relatedPosts = useMemo(
    () => postsData.filter((p) => p.id !== selectedPost.id).slice(0, 2),
    [selectedPost.id],
  );

  const handleNavigate = (nextPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectPost = (id) => {
    setSelectedPostId(id);
    setPage("detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar currentPage={page} onNavigate={handleNavigate} />

      {page === "home" && (
        <Home
          posts={postsData}
          onNavigate={handleNavigate}
          onSelectPost={handleSelectPost}
        />
      )}

      {page === "posts" && (
        <Posts posts={postsData} onSelectPost={handleSelectPost} />
      )}

      {page === "detail" && (
        <PostDetail
          post={selectedPost}
          relatedPosts={relatedPosts}
          onBack={() => handleNavigate("posts")}
          onSelectPost={handleSelectPost}
        />
      )}

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
