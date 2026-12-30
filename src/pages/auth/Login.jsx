/** @format */

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../api/auth";
import loginIllustration from "../../assets/Login illustration.png";
import logoImg from "../../assets/Link.png";

export default function Login() {
  const navigate = useNavigate();
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const user = loginUser(login, password);
      if (user.role === "admin") {
        navigate("/admin", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      <div className="flex flex-col justify-center items-center bg-white px-6 py-12">
        <div className="w-full max-w-md">
          <div className="mb-4">
            <img src={logoImg} alt="Blogify" className="h-8 object-contain" />
          </div>

          <Link
            to="/"
            className="inline-block text-sm text-gray-600 hover:text-indigo-600 mb-6"
          >
            ← Back to Home
          </Link>

          <div className="border border-gray-200 rounded-xl p-8 shadow-sm">
            <h1 className="text-2xl font-bold text-gray-900">Welcome Back</h1>
            <p className="text-sm text-gray-500 mt-1 mb-6">
              Enter your credentials to access your account
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Login
                </label>
                <input
                  type="text"
                  value={login}
                  onChange={(e) => setLogin(e.target.value)}
                  placeholder="admin yoki oddiyodam"
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              {error && (
                <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-medium py-2.5 rounded-lg transition cursor-pointer"
              >
                {loading ? "Kirilmoqda..." : "Login"}
              </button>
            </form>

            <div className="mt-6 text-xs text-gray-500 bg-gray-50 p-3 rounded-lg space-y-1">
              <p>
                Admin: <b>admin</b> / <b>admin123</b>
              </p>
              <p>
                User: <b>oddiyodam</b> / <b>oddiyodam123</b>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden lg:flex flex-col justify-center items-center bg-[#f4f1fe] p-12 text-center">
        <img
          src={loginIllustration}
          alt="Start Your Journey"
          className="w-full max-w-md aspect-square rounded-2xl object-cover shadow-lg mb-8"
        />
        <h2 className="text-2xl font-bold text-gray-900">Start Your Journey</h2>
        <p className="text-sm text-gray-600 mt-2">
          Join thousands of creators sharing their stories on Blogify
        </p>
      </div>
    </div>
  );
}
