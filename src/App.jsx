/** @format */

import { useMemo, useState } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useNavigate,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Posts from "./pages/Posts";
import PostDetail from "./pages/PostDetail";
import Login from "./pages/auth/Login";
import Dashboard from "./pages/admin/Dashboard";
import { postsData } from "./data/posts";

function AppRoutes() {
  const navigate = useNavigate();
  const [selectedPostId, setSelectedPostId] = useState(postsData[0]?.id);

  const selectedPost = useMemo(
    () => postsData.find((p) => p.id === selectedPostId) || postsData[0],
    [selectedPostId],
  );

  const relatedPosts = useMemo(
    () => postsData.filter((p) => p.id !== selectedPost?.id).slice(0, 2),
    [selectedPost?.id],
  );

  const handleNavigate = (nextPage) => {
    if (nextPage === "home") navigate("/");
    else if (nextPage === "posts") navigate("/posts");
    else if (nextPage === "login") navigate("/login");
    else if (nextPage === "admin") navigate("/admin");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectPost = (id) => {
    setSelectedPostId(id);
    navigate(`/posts/${id}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Routes>
      {/* Home */}
      <Route
        path="/"
        element={
          <div className="min-h-screen bg-white text-slate-900">
            <Navbar currentPage="home" onNavigate={handleNavigate} />
            <Home
              posts={postsData}
              onNavigate={handleNavigate}
              onSelectPost={handleSelectPost}
            />
            <Footer onNavigate={handleNavigate} />
          </div>
        }
      />

      {/* Posts */}
      <Route
        path="/posts"
        element={
          <div className="min-h-screen bg-white text-slate-900">
            <Navbar currentPage="posts" onNavigate={handleNavigate} />
            <Posts posts={postsData} onSelectPost={handleSelectPost} />
            <Footer onNavigate={handleNavigate} />
          </div>
        }
      />

      {/* Post Detail */}
      <Route
        path="/posts/:id"
        element={
          <div className="min-h-screen bg-white text-slate-900">
            <Navbar currentPage="detail" onNavigate={handleNavigate} />
            <PostDetail
              post={selectedPost}
              relatedPosts={relatedPosts}
              onBack={() => handleNavigate("posts")}
              onSelectPost={handleSelectPost}
            />
            <Footer onNavigate={handleNavigate} />
          </div>
        }
      />

      {/* Login */}
      <Route path="/login" element={<Login />} />

      {/* Admin Panel (Himoyalangan) */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute requiredRole="admin">
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Boshqa barcha manzillar Home'ga qaytadi */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
