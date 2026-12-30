/** @format */

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../../api/auth";
import { postsData as initialPosts } from "../../data/posts";

const POSTS_KEY = "blogify_posts";

export default function Dashboard() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("dashboard"); // "dashboard" | "posts" | "create"
  const [postsList, setPostsList] = useState([]);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Technology");
  const [imagePreview, setImagePreview] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(POSTS_KEY);
      if (saved) {
        setPostsList(JSON.parse(saved));
      } else {
        const formatted = (initialPosts || []).map((p, idx) => ({
          id: p.id ?? idx + 1,
          slug: p.slug || `post-${p.id ?? idx + 1}`,
          title: p.title || "Untitled Post",
          category: p.category || "Technology",
          author: p.author || "Admin",
          date: p.date || "2026-12-30",
          readTime: p.readTime || "4 min read",
          status: "Published",
          excerpt: p.excerpt || "",
          content:
            p.content ||
            (p.sections || [])
              .map((s) => `${s.heading}\n${s.text}`)
              .join("\n\n"),
          sections: p.sections || [],
          image: p.image || "",
        }));
        setPostsList(formatted);
        localStorage.setItem(POSTS_KEY, JSON.stringify(formatted));
      }
    } catch {
      setPostsList([]);
    }
  }, []);

  function savePosts(next) {
    setPostsList(next);
    localStorage.setItem(POSTS_KEY, JSON.stringify(next));
  }

  function handleLogout() {
    logoutUser();
    navigate("/login", { replace: true });
  }

  function handleImageChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImagePreview(String(reader.result || ""));
    reader.readAsDataURL(file);
  }

  function handlePublish(e) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const cleanTitle = title.trim();
    const cleanContent = content.trim();
    const slug = cleanTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    if (editingId !== null) {
      const updated = postsList.map((item) =>
        item.id === editingId
          ? {
              ...item,
              slug: slug || item.slug,
              title: cleanTitle,
              content: cleanContent,
              excerpt: cleanContent.slice(0, 150),
              category,
              image: imagePreview || item.image,
            }
          : item,
      );
      savePosts(updated);
      setEditingId(null);
    } else {
      const newPost = {
        id: Date.now(),
        slug: slug || `post-${Date.now()}`,
        title: cleanTitle,
        category,
        author: "Admin",
        date: new Date().toISOString().slice(0, 10),
        readTime: "4 min read",
        status: "Published",
        excerpt: cleanContent.slice(0, 150),
        content: cleanContent,
        sections: [{ heading: cleanTitle, text: cleanContent }],
        image: imagePreview,
      };
      savePosts([newPost, ...postsList]);
    }

    setTitle("");
    setContent("");
    setCategory("Technology");
    setImagePreview("");
    setTab("posts");
  }

  function handleDelete(id) {
    savePosts(postsList.filter((p) => p.id !== id));
  }

  function handleEdit(post) {
    setEditingId(post.id);
    setTitle(post.title);
    setContent(
      post.content ||
        (post.sections || [])
          .map((s) => `${s.heading}\n${s.text}`)
          .join("\n\n"),
    );
    setCategory(post.category || "Technology");
    setImagePreview(post.image || "");
    setTab("create");
  }

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <aside className="w-60 bg-white border-r border-gray-200 flex flex-col justify-between p-5">
        <div>
          <div className="mb-8">
            <h2 className="text-xl font-bold text-indigo-600">Blogify</h2>
            <p className="text-xs text-gray-500">Admin Panel</p>
          </div>

          <nav className="space-y-1.5 text-sm">
            <button
              onClick={() => setTab("dashboard")}
              className={`w-full text-left px-3 py-2.5 rounded-lg font-medium cursor-pointer ${
                tab === "dashboard"
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              Dashboard
            </button>

            <button
              onClick={() => setTab("posts")}
              className={`w-full text-left px-3 py-2.5 rounded-lg font-medium cursor-pointer ${
                tab === "posts"
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              Posts
            </button>

            <button
              onClick={() => {
                setEditingId(null);
                setTitle("");
                setContent("");
                setImagePreview("");
                setTab("create");
              }}
              className={`w-full text-left px-3 py-2.5 rounded-lg font-medium cursor-pointer ${
                tab === "create"
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              + Create Post
            </button>
          </nav>
        </div>

        <button
          onClick={handleLogout}
          className="w-full text-left px-3 py-2.5 rounded-lg text-sm text-red-600 hover:bg-red-50 font-medium cursor-pointer"
        >
          ← Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {tab === "dashboard" && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-sm text-gray-500">
                Welcome back! Here&apos;s an overview of your blog.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <p className="text-xs text-emerald-600 font-medium">+12%</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">
                  {postsList.length}
                </p>
                <p className="text-xs text-gray-500 mt-1">Total Posts</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <p className="text-xs text-emerald-600 font-medium">+2</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">6</p>
                <p className="text-xs text-gray-500 mt-1">Categories</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <p className="text-xs text-emerald-600 font-medium">+23%</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">12.5K</p>
                <p className="text-xs text-gray-500 mt-1">Total Views</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <p className="text-xs text-emerald-600 font-medium">+8%</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">1.2K</p>
                <p className="text-xs text-gray-500 mt-1">Active Users</p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h2 className="text-base font-semibold text-gray-900 mb-4">
                Recent Posts
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="border-b border-gray-200 text-gray-500">
                      <th className="py-2.5 pr-4">Title</th>
                      <th className="py-2.5 pr-4">Category</th>
                      <th className="py-2.5 pr-4">Date</th>
                      <th className="py-2.5 pr-4">Status</th>
                      <th className="py-2.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {postsList.map((post) => (
                      <tr key={post.id} className="border-b border-gray-100">
                        <td className="py-3 pr-4 font-medium text-gray-900">
                          {post.title}
                        </td>
                        <td className="py-3 pr-4 text-indigo-600">
                          {post.category}
                        </td>
                        <td className="py-3 pr-4 text-gray-500">{post.date}</td>
                        <td className="py-3 pr-4">
                          <span className="px-2.5 py-1 rounded-full text-xs bg-emerald-50 text-emerald-700">
                            {post.status}
                          </span>
                        </td>
                        <td className="py-3 text-right space-x-3">
                          <button
                            onClick={() => handleEdit(post)}
                            className="text-indigo-600 hover:underline cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(post.id)}
                            className="text-red-600 hover:underline cursor-pointer"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {tab === "posts" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-gray-900">All Posts</h1>
              <button
                onClick={() => setTab("create")}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium cursor-pointer"
              >
                + Create Post
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {postsList.map((post) => (
                <div
                  key={post.id}
                  className="bg-white border border-gray-200 rounded-xl p-5 space-y-3"
                >
                  {post.image && (
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-40 object-cover rounded-lg"
                    />
                  )}
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{post.category}</span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="font-semibold text-gray-900">{post.title}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {post.excerpt || post.content}
                  </p>
                  <div className="flex gap-3 pt-2 text-sm">
                    <button
                      onClick={() => handleEdit(post)}
                      className="text-indigo-600 hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(post.id)}
                      className="text-red-600 hover:underline cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "create" && (
          <form onSubmit={handlePublish} className="space-y-6 max-w-5xl">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {editingId !== null ? "Edit Post" : "Create New Post"}
              </h1>
              <p className="text-sm text-gray-500">
                Fill in the details to create a new blog post
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Post Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter post title..."
                    required
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Content
                  </label>
                  <textarea
                    rows={10}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Write your post content here..."
                    required
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-3">
                  <h3 className="text-sm font-semibold text-gray-900">
                    Post Settings
                  </h3>
                  <label className="block text-xs text-gray-600">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  >
                    <option value="Technology">Technology</option>
                    <option value="Productivity">Productivity</option>
                    <option value="Design">Design</option>
                  </select>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-3">
                  <h3 className="text-sm font-semibold text-gray-900">
                    Featured Image
                  </h3>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleImageChange}
                    className="text-xs text-gray-600"
                  />
                  {imagePreview && (
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-36 object-cover rounded-lg"
                    />
                  )}
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-lg cursor-pointer"
                  >
                    {editingId !== null ? "Save Changes" : "Publish Post"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab("dashboard")}
                    className="px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-700 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
