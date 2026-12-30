/** @format */

import logoImg from "../assets/Link.png";

export default function Footer({ onNavigate }) {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-3 sm:px-6">
        <div className="space-y-3">
          <img
            src={logoImg}
            alt="Blogify"
            className="h-8 w-auto object-contain"
          />
          <p className="max-w-xs text-sm leading-relaxed text-slate-500">
            Modern publishing for developers, designers, and thoughtful writers.
          </p>
        </div>

        <div className="space-y-2.5">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>
              <button
                type="button"
                onClick={() => onNavigate("home")}
                className="hover:text-indigo-600"
              >
                Home
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate("posts")}
                className="hover:text-indigo-600"
              >
                Explore Posts
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate("login")}
                className="hover:text-indigo-600"
              >
                Login
              </button>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Connect
          </h4>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>GitHub</li>
            <li>X / Twitter</li>
            <li>Community</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200/80 py-5 text-center text-xs text-slate-400">
        © 2026 Blogify. All rights reserved.
      </div>
    </footer>
  );
}
