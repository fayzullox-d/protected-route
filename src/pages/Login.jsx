/** @format */

import { useState } from "react";
import logoImg from "../assets/Link.png";
import loginIllustrationImg from "../assets/Login illustration.png";
import { loginUser } from "../api/auth";

export default function Login({ onNavigate, onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccessMsg("");
    setLoading(true);

    try {
      const data = await loginUser({ email: email.trim(), password });
      setSuccessMsg("Muvaffaqiyatli kirdingiz!");
      if (onLoginSuccess) {
        onLoginSuccess(data);
      }
      setTimeout(() => {
        onNavigate("posts");
      }, 600);
    } catch (err) {
      setError(err.message || "Email yoki parol noto‘g‘ri.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen grid-cols-1 bg-white lg:grid-cols-2">
      {/* CHAP TOMON: FORMA */}
      <div className="flex flex-col justify-center px-6 py-12 sm:px-14 lg:px-20">
        <div className="mx-auto w-full max-w-md">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="mb-6 inline-flex items-center focus:outline-none"
          >
            <img
              src={logoImg}
              alt="Blogify"
              className="h-8 w-auto object-contain"
            />
          </button>

          <div className="mb-6">
            <button
              type="button"
              onClick={() => onNavigate("home")}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-indigo-600"
            >
              ← Back to Home
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm sm:p-8">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Welcome Back
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">
              Enter your credentials to access your account
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              {error && (
                <p className="rounded-lg bg-red-50 px-3.5 py-2.5 text-sm text-red-600">
                  {error}
                </p>
              )}

              {successMsg && (
                <p className="rounded-lg bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-700">
                  {successMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              Don&apos;t have an account?{" "}
              <button
                type="button"
                onClick={() => onNavigate("posts")}
                className="font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
              >
                Signup
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* O'NG TOMON: ILLUSTRATSIYA */}
      <div className="hidden flex-col items-center justify-center bg-[#f4f2ff] px-10 py-12 lg:flex">
        <div className="w-full max-w-md text-center">
          <div className="mx-auto overflow-hidden rounded-3xl bg-white/60 shadow-lg ring-1 ring-indigo-100">
            <img
              src={loginIllustrationImg}
              alt="Start Your Journey"
              className="aspect-square w-full object-cover"
            />
          </div>

          <h2 className="mt-8 text-2xl font-bold tracking-tight text-slate-900">
            Start Your Journey
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Join thousands of creators sharing their stories on Blogify
          </p>
        </div>
      </div>
    </div>
  );
}
