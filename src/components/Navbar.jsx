/** @format */

import logoImg from "../assets/Link.png";

export default function Navbar({ currentPage, onNavigate }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 focus:outline-none"
        >
          <img
            src={logoImg}
            alt="Blogify"
            className="h-8 w-auto object-contain"
          />
        </button>

        <nav className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
              currentPage === "home"
                ? "bg-indigo-50 text-indigo-600"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate("posts")}
            className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
              currentPage === "posts"
                ? "bg-indigo-50 text-indigo-600"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            Posts
          </button>
          <button
            type="button"
            onClick={() => onNavigate("login")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold shadow-sm transition ${
              currentPage === "login"
                ? "bg-indigo-700 text-white"
                : "bg-indigo-600 text-white hover:bg-indigo-700"
            }`}
          >
            Login
          </button>
        </nav>
      </div>
    </header>
  );
}
